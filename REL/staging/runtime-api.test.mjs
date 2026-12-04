import test from 'node:test';
import assert from 'node:assert/strict';
import { createRuntimeApiServer } from './runtime-api.mjs';

const TOKEN = 'test-runtime-token-0123456789-abcdef';

async function withServer(t, options = {}) {
  const calls = [];
  const relCaller = {
    async invoke(payload) {
      calls.push(payload);
      if (options.fail) throw new Error('private internal failure');
      return {
        runtime: { gkbRevision: 'a'.repeat(40), freshness: 'REVISION_CHECKED_AT_INVOCATION' },
        result: { format: 'SAMANTHA_REL_TRAVERSAL_RESULT', formatVersion: 1, status: 'COMPLETE', claims: [] }
      };
    }
  };
  const server = createRuntimeApiServer({
    relCaller,
    apiToken: TOKEN,
    maxRequestsPerMinute: options.maxRequestsPerMinute ?? 60,
    logError: options.logError ?? (() => {})
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise(resolve => server.close(resolve)));
  const address = server.address();
  return {
    calls,
    url: 'http://127.0.0.1:' + address.port,
    headers: { authorization: 'Bearer ' + TOKEN, 'content-type': 'application/json' }
  };
}

test('health endpoint reports process health without exposing runtime secrets', async t => {
  const h = await withServer(t);
  const response = await fetch(h.url + '/v1/health');
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.status, 'OK');
  assert.equal(JSON.stringify(body).includes(TOKEN), false);
});

test('authenticated traversal forwards only the validated bounded contract', async t => {
  const h = await withServer(t);
  const response = await fetch(h.url + '/v1/rel/traverse', {
    method: 'POST',
    headers: h.headers,
    body: JSON.stringify({ seedClaimIds: ['CLAIM-1'], direction: 'both' })
  });
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.format, 'SAMANTHA_REL_API_RESPONSE');
  assert.equal(body.result.status, 'COMPLETE');
  assert.deepEqual(h.calls[0], {
    seedClaimIds: ['CLAIM-1'], direction: 'both', maxDepth: 3, maxClaims: 50, forceRefresh: false
  });
});

test('rejects missing or invalid bearer authentication', async t => {
  const h = await withServer(t);
  const response = await fetch(h.url + '/v1/rel/traverse', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ seedClaimIds: ['A'] })
  });
  assert.equal(response.status, 401);
  assert.equal((await response.json()).error.code, 'UNAUTHORIZED');
  assert.equal(h.calls.length, 0);
});

test('rejects unknown request fields and invalid traversal bounds', async t => {
  const h = await withServer(t);
  for (const payload of [
    { seedClaimIds: ['A'], accountData: { secret: true } },
    { seedClaimIds: ['A', 'A'] },
    { seedClaimIds: ['A'], maxDepth: 4 },
    { seedClaimIds: ['A'], maxClaims: 0 }
  ]) {
    const response = await fetch(h.url + '/v1/rel/traverse', {
      method: 'POST', headers: h.headers, body: JSON.stringify(payload)
    });
    assert.equal(response.status, 400);
  }
  assert.equal(h.calls.length, 0);
});

test('rejects non-JSON content types and malformed JSON', async t => {
  const h = await withServer(t);
  const wrongType = await fetch(h.url + '/v1/rel/traverse', {
    method: 'POST', headers: { ...h.headers, 'content-type': 'text/plain' }, body: '{}'
  });
  assert.equal(wrongType.status, 415);
  const malformed = await fetch(h.url + '/v1/rel/traverse', {
    method: 'POST', headers: h.headers, body: '{'
  });
  assert.equal(malformed.status, 400);
  assert.equal(h.calls.length, 0);
});

test('returns a generic unavailable response and does not leak internal errors', async t => {
  const h = await withServer(t, { fail: true });
  const response = await fetch(h.url + '/v1/rel/traverse', {
    method: 'POST', headers: h.headers, body: JSON.stringify({ seedClaimIds: ['A'] })
  });
  const body = await response.json();
  assert.equal(response.status, 503);
  assert.equal(body.error.code, 'REL_RUNTIME_UNAVAILABLE');
  assert.equal(JSON.stringify(body).includes('private internal failure'), false);
});

test('applies a process-local request rate limit', async t => {
  const h = await withServer(t, { maxRequestsPerMinute: 1 });
  const request = () => fetch(h.url + '/v1/rel/traverse', {
    method: 'POST', headers: h.headers, body: JSON.stringify({ seedClaimIds: ['A'] })
  });
  assert.equal((await request()).status, 200);
  const limited = await request();
  assert.equal(limited.status, 429);
  assert.equal((await limited.json()).error.code, 'RATE_LIMITED');
});
