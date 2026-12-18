#!/usr/bin/env node
import { handleJsonRpcMessage, SERVER_INFO } from './server.mjs';

const args = process.argv.slice(2);
if (args.includes('--version') || args.includes('-v')) {
  process.stdout.write(`${SERVER_INFO.name} ${SERVER_INFO.version}\n`);
  process.exit(0);
}
if (args.includes('--help') || args.includes('-h')) {
  process.stdout.write(
    `${SERVER_INFO.title} (v${SERVER_INFO.version})\n` +
      'Usage: cognme-pet-ai-mcp (runs MCP server over stdio)\n' +
      'Remote Streamable HTTP endpoints (zero install):\n' +
      '  - https://soulbridge.cognme.com/mcp\n' +
      '  - https://dreampaw.cognme.com/mcp\n' +
      '  - https://cognme.com/mcp\n'
  );
  process.exit(0);
}

let buffer = Buffer.alloc(0);
let framingMode = null; // 'line' | 'content-length'

function writeResponse(resp, mode) {
  if (!resp) return;
  const json = JSON.stringify(resp);
  if (mode === 'content-length') {
    const byteLen = Buffer.byteLength(json, 'utf8');
    process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${json}`);
  } else {
    process.stdout.write(`${json}\n`);
  }
}

async function processBuffer() {
  while (buffer.length > 0) {
    const preview = buffer.subarray(0, Math.min(buffer.length, 32)).toString('utf8');
    if (framingMode === 'content-length' || preview.startsWith('Content-Length:')) {
      const sepIdx = buffer.indexOf('\r\n\r\n');
      if (sepIdx === -1) return;
      const header = buffer.subarray(0, sepIdx).toString('utf8');
      const match = header.match(/Content-Length:\s*(\d+)/i);
      if (!match) {
        buffer = buffer.subarray(sepIdx + 4);
        continue;
      }
      const len = Number(match[1]);
      const totalLen = sepIdx + 4 + len;
      if (buffer.length < totalLen) return;
      const body = buffer.subarray(sepIdx + 4, totalLen).toString('utf8');
      buffer = buffer.subarray(totalLen);
      framingMode = 'content-length';
      await dispatchRaw(body, 'content-length');
    } else {
      const nlIdx = buffer.indexOf('\n');
      if (nlIdx === -1) return;
      const line = buffer.subarray(0, nlIdx).toString('utf8').trim();
      buffer = buffer.subarray(nlIdx + 1);
      if (!line) continue;
      framingMode = 'line';
      await dispatchRaw(line, 'line');
    }
  }
}

async function dispatchRaw(raw, mode) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    writeResponse({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, mode);
    return;
  }
  if (Array.isArray(parsed)) {
    const out = [];
    for (const item of parsed) {
      const res = await handleJsonRpcMessage(item);
      if (res) out.push(res);
    }
    if (out.length > 0) writeResponse(out, mode);
    return;
  }
  const res = await handleJsonRpcMessage(parsed);
  writeResponse(res, mode);
}

process.stdin.on('data', (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);
  processBuffer().catch((err) => {
    process.stderr.write(`MCP error: ${err?.message || err}\n`);
  });
});
