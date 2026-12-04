import { createServer } from 'node:http';
import { randomUUID, timingSafeEqual } from 'node:crypto';

const API_FORMAT = 'SAMANTHA_REL_API_RESPONSE';
const API_VERSION = 1;
const ROUTE = '/v1/rel/traverse';
const HEALTH_ROUTE = '/v1/health';
const ALLOWED_FIELDS = new Set(['seedClaimIds', 'direction', 'maxDepth', 'maxClaims', 'forceRefresh']);

class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function sendJson(response, status, payload) {
  const body = JSON.stringify(payload);
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer'
  });
  response.end(body);
}

function authorized(request, expectedToken) {
  const header = request.headers.authorization;
  if (typeof header !== 'string' || !header.startsWith('Bearer ')) return false;
  const supplied = Buffer.from(header.slice(7), 'utf8');
  const expected = Buffer.from(expectedToken, 'utf8');
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

async function readJson(request, maxBodyBytes) {
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of request) {
    totalBytes += chunk.length;
    if (totalBytes > maxBodyBytes) {
      throw new HttpError(413, 'REQUEST_TOO_LARGE', 'Request body exceeds the configured limit');
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, 'INVALID_JSON', 'Request body must be valid JSON');
  }
}

function validatePayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new HttpError(400, 'INVALID_REQUEST', 'Request body must be a JSON object');
  }
  for (const key of Object.keys(payload)) {
    if (!ALLOWED_FIELDS.has(key)) {
      throw new HttpError(400, 'UNKNOWN_FIELD', 'Request contains an unsupported field');
    }
  }
  const { seedClaimIds, direction = 'both', maxDepth = 3, maxClaims = 50, forceRefresh = false } = payload;
  if (!Array.isArray(seedClaimIds) || seedClaimIds.length < 1 || seedClaimIds.length > 10 ||
      seedClaimIds.some(id => typeof id !== 'string' || !id.trim() || id.length > 256)) {
    throw new HttpError(400, 'INVALID_SEEDS', 'seedClaimIds must contain 1-10 non-empty strings');
  }
  if (new Set(seedClaimIds).size !== seedClaimIds.length) {
    throw new HttpError(400, 'DUPLICATE_SEEDS', 'seedClaimIds must be unique');
  }
  if (!['incoming', 'outgoing', 'both'].includes(direction)) {
    throw new HttpError(400, 'INVALID_DIRECTION', 'direction must be incoming, outgoing, or both');
  }
  if (!Number.isInteger(maxDepth) || maxDepth < 1 || maxDepth > 3) {
    throw new HttpError(400, 'INVALID_DEPTH', 'maxDepth must be an integer from 1 to 3');
  }
  if (!Number.isInteger(maxClaims) || maxClaims < seedClaimIds.length || maxClaims > 50) {
    throw new HttpError(400, 'INVALID_MAX_CLAIMS', 'maxClaims must be from seed count to 50');
  }
  if (typeof forceRefresh !== 'boolean') {
    throw new HttpError(400, 'INVALID_REFRESH_FLAG', 'forceRefresh must be a boolean');
  }
  return { seedClaimIds, direction, maxDepth, maxClaims, forceRefresh };
}

export function createRuntimeApiServer({
  relCaller,
  apiToken,
  maxBodyBytes = 16 * 1024,
  maxRequestsPerMinute = 60,
  now = () => Date.now(),
  logError = error => process.stderr.write(JSON.stringify(error) + '\n')
} = {}) {
  if (!relCaller || typeof relCaller.invoke !== 'function') {
    throw new TypeError('relCaller.invoke must be provided');
  }
  if (typeof apiToken !== 'string' || Buffer.byteLength(apiToken, 'utf8') < 32) {
    throw new TypeError('apiToken must contain at least 32 UTF-8 bytes');
  }
  if (!Number.isInteger(maxBodyBytes) || maxBodyBytes < 256) {
    throw new RangeError('maxBodyBytes must be an integer of at least 256');
  }
  if (!Number.isInteger(maxRequestsPerMinute) || maxRequestsPerMinute < 1) {
    throw new RangeError('maxRequestsPerMinute must be a positive integer');
  }

  const requestTimes = [];
  const server = createServer(async (request, response) => {
    const requestId = randomUUID();
    if (request.method === 'GET' && request.url === HEALTH_ROUTE) {
      sendJson(response, 200, {
        format: 'SAMANTHA_RUNTIME_HEALTH',
        formatVersion: 1,
        status: 'OK',
        service: 'samantha-rel-runtime',
        requestId
      });
      return;
    }
    if (request.method !== 'POST' || request.url !== ROUTE) {
      sendJson(response, 404, { error: { code: 'NOT_FOUND' }, requestId });
      return;
    }
    if (!authorized(request, apiToken)) {
      sendJson(response, 401, { error: { code: 'UNAUTHORIZED' }, requestId });
      return;
    }

    const currentTime = now();
    while (requestTimes.length && requestTimes[0] <= currentTime - 60_000) requestTimes.shift();
    if (requestTimes.length >= maxRequestsPerMinute) {
      sendJson(response, 429, { error: { code: 'RATE_LIMITED' }, requestId });
      return;
    }
    requestTimes.push(currentTime);

    try {
      const contentType = request.headers['content-type'] || '';
      if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
        throw new HttpError(415, 'UNSUPPORTED_MEDIA_TYPE', 'Content-Type must be application/json');
      }
      const payload = validatePayload(await readJson(request, maxBodyBytes));
      const runtimeResponse = await relCaller.invoke(payload);
      if (!runtimeResponse || !runtimeResponse.result || !runtimeResponse.runtime) {
        throw new Error('REL caller returned an invalid runtime response envelope');
      }
      sendJson(response, 200, {
        format: API_FORMAT,
        formatVersion: API_VERSION,
        requestId,
        runtime: runtimeResponse.runtime,
        result: runtimeResponse.result
      });
    } catch (error) {
      if (error instanceof HttpError) {
        sendJson(response, error.status, { error: { code: error.code, message: error.message }, requestId });
        return;
      }
      logError({ event: 'REL_RUNTIME_INVOCATION_FAILED', requestId, errorName: error?.name || 'Error' });
      sendJson(response, 503, {
        error: {
          code: 'REL_RUNTIME_UNAVAILABLE',
          message: 'REL could not complete the request; no cached fallback was served'
        },
        requestId
      });
    }
  });
  server.headersTimeout = 10_000;
  server.requestTimeout = 20_000;
  server.keepAliveTimeout = 5_000;
  return server;
}
