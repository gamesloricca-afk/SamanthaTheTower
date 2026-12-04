import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  createGitHubGkbRevisionResolver,
  createGitWorktreeGkbLoader
} from './runtime-bootstrap.mjs';

async function createFixtureRepository() {
  const root = await mkdtemp(join(tmpdir(), 'samantha-gkb-loader-test-'));
  const repo = join(root, 'repo');
  await mkdir(join(repo, 'GKB', 'adapter'), { recursive: true });
  await mkdir(join(repo, 'GKB', 'domains'), { recursive: true });
  execFileSync('git', ['init', repo], { stdio: 'ignore' });
  execFileSync('git', ['-C', repo, 'config', 'user.email', 'test@example.invalid']);
  execFileSync('git', ['-C', repo, 'config', 'user.name', 'Samantha test']);
  execFileSync('git', ['-C', repo, 'remote', 'add', 'origin', 'https://github.com/gamesloricca-afk/SamanthaTheTower.git']);
  await writeFile(join(repo, 'GKB', 'adapter', 'canonical-search.mjs'),
    'export function searchCanonicalClaims() { return { format: "fixture" }; }\n');
  await writeFile(join(repo, 'GKB', 'domains', 'fixture.json'), '{}\n');
  execFileSync('git', ['-C', repo, 'add', '.']);
  execFileSync('git', ['-C', repo, 'commit', '-m', 'fixture'], { stdio: 'ignore' });
  const revision = execFileSync('git', ['-C', repo, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  return { root, repo, revision };
}

test('GitHub resolver returns only the GKB branch full commit SHA', async () => {
  const expected = 'b'.repeat(40);
  let requestedUrl = '';
  const resolver = createGitHubGkbRevisionResolver({
    token: 'read-only-token',
    apiBaseUrl: 'https://api.example.invalid',
    fetchImpl: async (url, options) => {
      requestedUrl = String(url);
      assert.equal(options.headers.authorization, 'Bearer read-only-token');
      return { ok: true, json: async () => ({ commit: { sha: expected } }) };
    }
  });
  assert.equal(await resolver(), expected);
  assert.equal(requestedUrl, 'https://api.example.invalid/repos/gamesloricca-afk/SamanthaTheTower/branches/GKB');
});

test('GitHub resolver rejects malformed branch SHA and API failure', async () => {
  const malformed = createGitHubGkbRevisionResolver({
    fetchImpl: async () => ({ ok: true, json: async () => ({ commit: { sha: 'bad' } }) })
  });
  await assert.rejects(() => malformed(), /full 40-character/);
  const unavailable = createGitHubGkbRevisionResolver({
    fetchImpl: async () => ({ ok: false, status: 503 })
  });
  await assert.rejects(() => unavailable(), /HTTP 503/);
});

test('loader checks repository identity, checks out the exact SHA, and cleans up', async t => {
  const fixture = await createFixtureRepository();
  t.after(() => rm(fixture.root, { recursive: true, force: true }));
  const loader = createGitWorktreeGkbLoader({
    gitDir: fixture.repo,
    worktreeRoot: fixture.root
  });
  const runtime = await loader({ revision: fixture.revision });
  assert.equal(runtime.revision, fixture.revision);
  assert.equal(typeof runtime.searchCanonicalClaims, 'function');
  assert.equal(runtime.searchCanonicalClaims().format, 'fixture');
  assert.match(runtime.domainsRoot, /GKB[\\/]domains$/);
  await access(runtime.domainsRoot);
  const worktreePath = runtime.domainsRoot.slice(0, runtime.domainsRoot.lastIndexOf('/GKB/domains'));
  await runtime.cleanup();
  await assert.rejects(() => access(worktreePath));
});

test('loader rejects a commit absent from the local mirror', async t => {
  const fixture = await createFixtureRepository();
  t.after(() => rm(fixture.root, { recursive: true, force: true }));
  const loader = createGitWorktreeGkbLoader({ gitDir: fixture.repo, worktreeRoot: fixture.root });
  await assert.rejects(() => loader({ revision: 'c'.repeat(40) }));
});

test('loader rejects a mirror with a different origin', async t => {
  const fixture = await createFixtureRepository();
  t.after(() => rm(fixture.root, { recursive: true, force: true }));
  execFileSync('git', ['-C', fixture.repo, 'remote', 'set-url', 'origin', 'https://example.invalid/other.git']);
  const loader = createGitWorktreeGkbLoader({ gitDir: fixture.repo, worktreeRoot: fixture.root });
  await assert.rejects(() => loader({ revision: fixture.revision }), /does not match/);
});
