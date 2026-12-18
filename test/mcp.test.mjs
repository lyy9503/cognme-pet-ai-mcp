import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { handleJsonRpcMessage } from '../src/server.mjs';

test('initialize negotiates MCP protocol version cleanly', async () => {
  const res = await handleJsonRpcMessage({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } },
  });
  assert.equal(res.result.protocolVersion, '2025-06-18');
  assert.equal(res.result.serverInfo.name, 'cognme-pet-ai-mcp');
});

test('tools/list exposes 4 read-only tools with complete parameter descriptions', async () => {
  const res = await handleJsonRpcMessage({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.equal(res.result.tools.length, 4);
  for (const tool of res.result.tools) {
    assert.ok(tool.name);
    assert.ok(tool.description);
    assert.equal(tool.annotations.readOnlyHint, true);
    for (const prop of Object.values(tool.inputSchema.properties || {})) {
      assert.ok(prop.description, `Missing description on ${tool.name}`);
    }
  }
});

test('calculate_pet_qol_hhhhhmm computes 0-70 score and threshold', async () => {
  const res = await handleJsonRpcMessage({
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: {
      name: 'calculate_pet_qol_hhhhhmm',
      arguments: {
        hurt: 8,
        hunger: 7,
        hydration: 8,
        hygiene: 7,
        happiness: 6,
        mobility: 3,
        more_good_days: 6,
        pet_name: 'Mango',
        locale: 'ja',
      },
    },
  });
  const data = JSON.parse(res.result.content[0].text);
  assert.equal(data.total_score, 45);
  assert.equal(data.above_acceptable_threshold, true);
  assert.equal(data.priority_attention_dimensions[0].factor, 'mobility');
  assert.match(data.guide_url, /\/ja\/articles\/pet-quality-of-life-scale-hhhhhmm\//);
});

test('build_pet_video_scene_prompt returns 3-photo checklist and localized guide URL', async () => {
  const res = await handleJsonRpcMessage({
    jsonrpc: '2.0',
    id: 4,
    method: 'tools/call',
    params: {
      name: 'build_pet_video_scene_prompt',
      arguments: {
        pet_name: 'Mochi',
        species: 'cat',
        coat_and_markings: 'calico cat with orange left ear and white paws',
        scene_style: 'chef-cooking',
        locale: 'ar',
      },
    },
  });
  const data = JSON.parse(res.result.content[0].text);
  assert.equal(data.three_photo_profile_checklist.length, 3);
  assert.match(data.copy_ready_prompt, /Mochi/);
  assert.equal(data.guide_url, 'https://dreampaw.cognme.com/ar/guides/');
});

test('cli stdio server answers newline-delimited JSON-RPC', async () => {
  const child = spawn(process.execPath, ['./src/cli.mjs'], { cwd: new URL('..', import.meta.url) });
  const chunks = [];
  child.stdout.on('data', (c) => chunks.push(c));
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 99, method: 'ping' }) + '\n');
  child.stdin.end();
  await new Promise((resolve) => child.on('close', resolve));
  const out = JSON.parse(Buffer.concat(chunks).toString('utf8').trim());
  assert.equal(out.id, 99);
  assert.deepEqual(out.result, {});
});
