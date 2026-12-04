import { execFile as execFileCallback } from 'node:child_process';
import { promisify } from 'node:util';
import { pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { stat, rm } from 'node:fs/promises';
import { createRelRuntimeCaller } from './rel-runtime-caller.mjs';

const execFile = promisify(execFileCallback);
const REPOSITORY = 'gamesloricca-afk/SamanthaTheTower';
const GKB_BRANCH = 'GKB';
const EXPECTED_REMOTE = 'https://github.com/gamesloricca-afk/SamanthaTheTower.git';
const SHA_PATTERN = /^[a-f0-9]{40}$/i;

function assertRevision(revision) {
  if (typeof revision !== 'string' || !SHA_PATTERN.test(revision)) {
    throw new TypeError('GKB revision must be a full 40-character Git commit SHA');
  }
}

export function createGitHubGkbRevisionResolver({
  fetchImpl = globalThis.fetch,
  token = null,
  apiBaseUrl = 'https://api.github.com'
} = {}) {
  if (typeof fetchImpl !== 'function') throw new TypeError('fetchImpl must be a function');
  return async function getCurrentGkbRevision() {
    const headers = {
      accept: 'application/vnd.github+json',
      'x-github-api-version': '2022-11-28'
    };
    if (token) headers.authorization = 'Bearer ' + token;
    const response = await fetchImpl(
      apiBaseUrl + '/repos/' + REPOSITORY + '/branches/' + GKB_BRANCH,
      { method: 'GET', headers, signal: AbortSignal.timeout(10_000) }
    );
    if (!response.ok) throw new Error('Unable to resolve GKB branch HEAD (HTTP ' + response.status + ')');
    const payload = await response.json();
    const revision = payload?.commit?.sha;
    assertRevision(revision);
    return revision;
  };
}

function normalizeRemote(remote) {
  return String(remote).trim().replace(/\.git$/i, '').replace(/\/+$/, '').toLowerCase();
}

export function createGitWorktreeGkbLoader({
  gitDir,
  expectedRemote = EXPECTED_REMOTE,
  worktreeRoot = tmpdir()
} = {}) {
  if (typeof gitDir !== 'string' || !gitDir.trim()) {
    throw new TypeError('gitDir must point to a local clone containing the GKB branch history');
  }
  const repositoryDir = resolve(gitDir);
  const normalizedExpectedRemote = normalizeRemote(expectedRemote);

  return async function loadGkbRuntime({ revision } = {}) {
    assertRevision(revision);
    const remoteResult = await execFile('git', ['-C', repositoryDir, 'remote', 'get-url', 'origin'], {
      timeout: 10_000, maxBuffer: 1024 * 1024
    });
    if (normalizeRemote(remoteResult.stdout) !== normalizedExpectedRemote) {
      throw new Error('Local GKB mirror origin does not match the approved Samantha repository');
    }
    await execFile('git', ['-C', repositoryDir, 'cat-file', '-e', revision + '^{commit}'], {
      timeout: 10_000, maxBuffer: 1024 * 1024
    });

    const worktreePath = join(resolve(worktreeRoot),
      'samantha-gkb-' + revision + '-' + process.pid + '-' + Date.now());
    await execFile('git', ['-C', repositoryDir, 'worktree', 'add', '--detach', worktreePath, revision], {
      timeout: 30_000, maxBuffer: 4 * 1024 * 1024
    });

    let cleaned = false;
    const cleanup = async () => {
      if (cleaned) return;
      cleaned = true;
      try {
        await execFile('git', ['-C', repositoryDir, 'worktree', 'remove', '--force', worktreePath], {
          timeout: 15_000, maxBuffer: 1024 * 1024
        });
      } catch {
        await rm(worktreePath, { recursive: true, force: true });
        try {
          await execFile('git', ['-C', repositoryDir, 'worktree', 'prune'], {
            timeout: 15_000, maxBuffer: 1024 * 1024
          });
        } catch {
          // Best effort only; no repository refs or source files are modified.
        }
      }
    };

    try {
      const modulePath = join(worktreePath, 'GKB', 'adapter', 'canonical-search.mjs');
      const domainsRoot = join(worktreePath, 'GKB', 'domains');
      const domainsStat = await stat(domainsRoot);
      if (!domainsStat.isDirectory()) throw new Error('Pinned GKB domains path is not a directory');
      const canonicalSearch = await import(pathToFileURL(modulePath).href);
      if (typeof canonicalSearch.searchCanonicalClaims !== 'function') {
        throw new TypeError('Pinned GKB module does not export searchCanonicalClaims()');
      }
      return { revision, searchCanonicalClaims: canonicalSearch.searchCanonicalClaims, domainsRoot, cleanup };
    } catch (error) {
      await cleanup();
      throw error;
    }
  };
}

export function createSamanthaRelCallerFromEnv({
  env = process.env,
  fetchImpl = globalThis.fetch
} = {}) {
  const gitDir = env.SAMANTHA_GKB_GIT_DIR;
  if (!gitDir) throw new Error('SAMANTHA_GKB_GIT_DIR is required');
  const getCurrentGkbRevision = createGitHubGkbRevisionResolver({
    fetchImpl,
    token: env.GITHUB_READ_TOKEN || null
  });
  const loadGkbRuntime = createGitWorktreeGkbLoader({ gitDir });
  const maxSnapshotAgeMs = Number(env.SAMANTHA_GKB_SNAPSHOT_TTL_MS || 300_000);
  return createRelRuntimeCaller({ getCurrentGkbRevision, loadGkbRuntime, maxSnapshotAgeMs });
}
