#!/usr/bin/env node
/**
 * Executes the published TheTowerSDK JSON reader and save extractors against
 * the four approved TestAccount fixtures. Report contains aggregate metadata
 * only: no player values, identifiers, raw JSON, or warning text.
 *
 * Required environment:
 *   SDK_DIR      absolute path to installed thetowersdk package
 *   REPORT_PATH  output JSON report path
 */
import { readFile, stat, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';

const ROOT = process.cwd();
const SDK_DIR = resolve(process.env.SDK_DIR ?? '');
const REPORT_PATH = resolve(
  process.env.REPORT_PATH ?? 'tower-sdk-four-fixture-report.json'
);

const FIXTURES = [
  { id: 'fixture-1', path: 'fixtures/player-saves/loricca.json' },
  { id: 'fixture-2', path: 'fixtures/player-saves/tom.json' },
  { id: 'fixture-3', path: 'fixtures/player-saves/tr3.json' },
  { id: 'fixture-4', path: 'fixtures/player-saves/vxibes.json' },
];

const EXTRACTORS = [
  ['workshop', 'readWorkshopFromSaveRoot'],
  ['modules', 'readModulesFromSaveRoot'],
  ['cards', 'readCardsFromSaveRoot'],
  ['labs', 'readLabsFromSaveRoot'],
  ['perks', 'readPerkChoicesFromSaveRoot'],
  ['relics', 'readRelicsFromSaveRoot'],
  ['battleHistory', 'findBattleHistoryItems'],
];

function safeError(error) {
  return {
    name: typeof error?.name === 'string' ? error.name : 'Error',
    code: typeof error?.code === 'string' ? error.code : null,
    // Deliberately omit error.message: parser errors can include source values.
  };
}

function summarizeShape(value) {
  if (value === null || value === undefined) {
    return { kind: value === null ? 'null' : 'undefined' };
  }
  if (Array.isArray(value)) {
    return { kind: 'array', itemCount: value.length };
  }
  if (typeof value !== 'object') {
    return { kind: typeof value };
  }

  const keys = Object.keys(value);
  const arrayFields = {};
  for (const key of keys) {
    if (Array.isArray(value[key])) arrayFields[key] = value[key].length;
  }

  return {
    kind: 'object',
    fieldCount: keys.length,
    arrayFieldCounts: arrayFields,
    warningCount: Array.isArray(value.warnings) ? value.warnings.length : 0,
  };
}

function getSdkVersion(sdkDir) {
  const packageJson = JSON.parse(
    require('node:fs').readFileSync(join(sdkDir, 'package.json'), 'utf8')
  );
  return {
    name: packageJson.name ?? null,
    version: packageJson.version ?? null,
    nodeEngine: packageJson.engines?.node ?? null,
  };
}

const report = {
  test: 'TowerSDK four player-save fixture runtime test',
  testVersion: '1.0.0',
  startedAt: new Date().toISOString(),
  runtime: {
    node: process.version,
    platform: process.platform,
    architecture: process.arch,
  },
  sdk: null,
  fixtureCount: FIXTURES.length,
  extractorNames: EXTRACTORS.map(([name]) => name),
  fixtures: [],
  summary: {
    fixturesTested: 0,
    sdkReadSucceeded: 0,
    sdkReadFailed: 0,
    extractorCalls: 0,
    extractorReturnedObject: 0,
    extractorReturnedArray: 0,
    extractorReturnedNull: 0,
    extractorFailed: 0,
  },
  limitations: [
    'This executes the published SDK in GitHub Actions; it is not a ChatGPT-hosted Samantha runtime.',
    'A non-null extractor result proves the extractor returned a value, not that game semantics or every field are correct.',
    'Null results mean the extractor reported no data for that section; they are not automatically treated as failures.',
    'The report intentionally excludes player values, raw JSON, fixture filenames, GUIDs, names, and warning text.',
    'Player-Declared Authority is not decided by this SDK test; Samantha must apply it in the later reconciliation stage.',
  ],
};

let fatalError = null;

try {
  if (!SDK_DIR) throw new Error('SDK_DIR is required.');

  const requireFromSdk = createRequire(
    join(dirname(dirname(SDK_DIR)), '__samantha_towersdk_fixture_test__.cjs')
  );
  const sdkPackage = requireFromSdk('thetowersdk/package.json');
  const sdkSave = requireFromSdk('thetowersdk/save');

  report.sdk = {
    name: sdkPackage.name ?? null,
    version: sdkPackage.version ?? null,
    nodeEngine: sdkPackage.engines?.node ?? null,
  };

  if (report.sdk.name !== 'thetowersdk' || report.sdk.version !== '0.14.1') {
    throw new Error('Unexpected TowerSDK package identity or version.');
  }

  const requiredFunctions = [
    'readToolExportJson',
    ...EXTRACTORS.map(([, functionName]) => functionName),
  ];
  const missingFunctions = requiredFunctions.filter(
    name => typeof sdkSave[name] !== 'function'
  );
  if (missingFunctions.length > 0) {
    throw new Error('Required public SDK save exports are missing.');
  }

  for (const fixture of FIXTURES) {
    const result = {
      id: fixture.id,
      input: { status: 'NOT_TESTED', byteCount: null },
      sdkRead: { status: 'NOT_TESTED', shape: null, error: null },
      extractors: {},
    };

    try {
      const absolutePath = join(ROOT, fixture.path);
      const [bytes, fileStats] = await Promise.all([
        readFile(absolutePath),
        stat(absolutePath),
      ]);
      result.input = {
        status: 'READ',
        byteCount: fileStats.size,
      };

      try {
        const parsedRoot = sdkSave.readToolExportJson(
          new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)
        );

        if (parsedRoot === null) {
          result.sdkRead = {
            status: 'RETURNED_NULL',
            shape: null,
            error: null,
          };
        } else {
          result.sdkRead = {
            status: 'RETURNED_OBJECT',
            shape: {
              rootFieldCount: Object.keys(parsedRoot).length,
              ...summarizeShape(parsedRoot),
            },
            error: null,
          };
          report.summary.sdkReadSucceeded += 1;

          for (const [extractorName, functionName] of EXTRACTORS) {
            report.summary.extractorCalls += 1;
            try {
              const extracted = sdkSave[functionName](parsedRoot);
              const shape = summarizeShape(extracted);
              let status = 'RETURNED_VALUE';
              if (extracted === null || extracted === undefined) {
                status = 'RETURNED_NULL';
                report.summary.extractorReturnedNull += 1;
              } else if (Array.isArray(extracted)) {
                status = 'RETURNED_ARRAY';
                report.summary.extractorReturnedArray += 1;
              } else if (typeof extracted === 'object') {
                status = 'RETURNED_OBJECT';
                report.summary.extractorReturnedObject += 1;
              }
              result.extractors[extractorName] = { status, shape };
            } catch (error) {
              report.summary.extractorFailed += 1;
              result.extractors[extractorName] = {
                status: 'FAILED',
                error: safeError(error),
              };
            }
          }
        }
      } catch (error) {
        result.sdkRead = {
          status: 'FAILED',
          shape: null,
          error: safeError(error),
        };
      }
    } catch (error) {
      result.input = {
        status: 'FAILED',
        byteCount: result.input.byteCount,
        error: safeError(error),
      };
    }

    if (result.sdkRead.status === 'FAILED' || result.sdkRead.status === 'RETURNED_NULL') {
      report.summary.sdkReadFailed += 1;
    }
    report.summary.fixturesTested += 1;
    report.fixtures.push(result);
  }
} catch (error) {
  fatalError = safeError(error);
}

report.finishedAt = new Date().toISOString();
report.status = fatalError
  ? 'FAILED'
  : report.summary.fixturesTested === FIXTURES.length
    && report.summary.sdkReadSucceeded === FIXTURES.length
    && report.summary.extractorFailed === 0
      ? 'PASSED'
      : 'FAILED';
report.fatalError = fatalError;

await mkdir(dirname(REPORT_PATH), { recursive: true });
await writeFile(REPORT_PATH, JSON.stringify(report, null, 2) + '\n', 'utf8');

// Console output is the same privacy-safe aggregate report uploaded as artifact.
console.log(JSON.stringify(report, null, 2));

if (report.status !== 'PASSED') process.exitCode = 1;
