import { createRuntimeApiServer } from './runtime-api.mjs';
import { createSamanthaRelCallerFromEnv } from './runtime-bootstrap.mjs';

const apiToken = process.env.SAMANTHA_REL_API_TOKEN;
const host = process.env.SAMANTHA_RUNTIME_HOST || '127.0.0.1';
const port = Number(process.env.PORT || process.env.SAMANTHA_RUNTIME_PORT || 8787);

if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  throw new RangeError('PORT must be an integer from 1 to 65535');
}
if (!apiToken || Buffer.byteLength(apiToken, 'utf8') < 32) {
  throw new Error('SAMANTHA_REL_API_TOKEN must be configured with at least 32 UTF-8 bytes');
}

const relCaller = createSamanthaRelCallerFromEnv();
const server = createRuntimeApiServer({ relCaller, apiToken });

server.listen(port, host, () => {
  process.stdout.write(JSON.stringify({
    event: 'SAMANTHA_REL_RUNTIME_LISTENING',
    host,
    port
  }) + '\n');
});

function shutdown(signal) {
  process.stdout.write(JSON.stringify({ event: 'SAMANTHA_REL_RUNTIME_SHUTDOWN', signal }) + '\n');
  server.close(error => {
    if (error) process.exitCode = 1;
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}
process.once('SIGTERM', () => shutdown('SIGTERM'));
process.once('SIGINT', () => shutdown('SIGINT'));
