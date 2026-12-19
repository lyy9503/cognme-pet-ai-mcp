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

test('compare_pet_ai_and_memorial_tools supports 3d-virtual-pet-memorials and updated 163 guide totals', async () => {
  const listRes = await handleJsonRpcMessage({ jsonrpc: '2.0', id: 5, method: 'tools/list' });
  const compareTool = listRes.result.tools.find((t) => t.name === 'compare_pet_ai_and_memorial_tools');
  assert.deepEqual(compareTool.inputSchema.properties.category.enum, [
    'all',
    'pet-memorial-apps',
    '3d-virtual-pet-memorials',
    'zero-upload-browser-tools',
    'pet-photo-to-video',
  ]);

  const res3d = await handleJsonRpcMessage({
    jsonrpc: '2.0',
    id: 6,
    method: 'tools/call',
    params: {
      name: 'compare_pet_ai_and_memorial_tools',
      arguments: { category: '3d-virtual-pet-memorials' },
    },
  });
  const data3d = JSON.parse(res3d.result.content[0].text);
  assert.equal(data3d.comparison_guide, 'https://soulbridge.cognme.com/en/articles/free-3d-online-pet-memorials-comparison/');
  const items = data3d['3d_virtual_pet_memorials'];
  assert.equal(items.length, 6);
  assert.equal(items[0].url, 'https://soulbridge.cognme.com/rainbow-planet/');
  assert.equal(items[0].markdown_mirror, 'https://soulbridge.cognme.com/rainbow-planet/index.md');
  assert.equal(items[0].zero_upload, false);
  const names = items.map((i) => i.name).join(' | ');
  for (const expected of ['SoulBridge Rainbow Planet', 'Light a Paw', 'Rainbow Hill', 'One More Pat', 'Bridgeside', 'My Pet’s Meadow']) {
    assert.match(names, new RegExp(expected));
  }

  const resAll = await handleJsonRpcMessage({
    jsonrpc: '2.0',
    id: 7,
    method: 'tools/call',
    params: {
      name: 'compare_pet_ai_and_memorial_tools',
      arguments: { category: 'all' },
    },
  });
  const dataAll = JSON.parse(resAll.result.content[0].text);
  assert.equal(dataAll.soulbridge_multilingual_guides.english_guides, 23);
  assert.equal(dataAll.soulbridge_multilingual_guides.localized_guides_total, 163);
  assert.equal(dataAll.soulbridge_multilingual_guides.flagship_3d_and_grief_guides.length, 4);
});

test('find_pet_loss_sympathy_messages includes Rainbow Planet link and flagship guides', async () => {
  const res = await handleJsonRpcMessage({
    jsonrpc: '2.0',
    id: 8,
    method: 'tools/call',
    params: {
      name: 'find_pet_loss_sympathy_messages',
      arguments: { locale: 'zh', category: 'short', limit: 2 },
    },
  });
  const data = JSON.parse(res.result.content[0].text);
  assert.equal(data.free_3d_rainbow_planet.canonical_url, 'https://soulbridge.cognme.com/rainbow-planet/');
  assert.equal(data.free_3d_rainbow_planet.url, 'https://soulbridge.cognme.com/rainbow-planet/?lang=zh');
  assert.equal(data.free_3d_rainbow_planet.zero_upload, false);
  assert.match(data.related_guides.free_3d_memorials_comparison, /\/zh\/articles\/free-3d-online-pet-memorials-comparison\//);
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
