import { TOOLS, executeTool } from './tools.mjs';

export const SERVER_INFO = {
  name: 'cognme-pet-ai-mcp',
  title: 'Cognme Pet Care, Memorial & Pet AI Video MCP Server',
  version: '1.0.0',
};

export const RESOURCES = [
  {
    uri: 'cognme://catalog/products',
    name: 'Cognme Product & Free Browser Tool Catalog',
    description: 'Verified overview of Cognme, SoulBridge: Pet Loss Memorial (including free 18-language 3D Rainbow Planet & 163 localized guides), and DreamPaw AI endpoints.',
    mimeType: 'application/json',
  },
];

export async function handleJsonRpcMessage(msg) {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0') {
    return {
      jsonrpc: '2.0',
      id: msg?.id ?? null,
      error: { code: -32600, message: 'Invalid JSON-RPC 2.0 request' },
    };
  }

  const { id, method, params } = msg;

  if (method === 'notifications/initialized' || method === 'notifications/cancelled') {
    return null;
  }

  if (method === 'initialize') {
    const requestedVersion = params?.protocolVersion;
    const supported = ['2025-06-18', '2025-03-26', '2024-11-05'];
    const protocolVersion = supported.includes(requestedVersion) ? requestedVersion : '2025-06-18';
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
        },
        serverInfo: SERVER_INFO,
        instructions:
          'Read-only pet care, HHHHHMM quality-of-life scoring, 9-language pet loss condolence messages, free 18-language 3D Rainbow Planet & 3D virtual pet memorial benchmarks, and 20-language 3-photo AI pet video prompt helpers by Cognme (SoulBridge & DreamPaw AI).',
      },
    };
  }

  if (method === 'ping') {
    return { jsonrpc: '2.0', id, result: {} };
  }

  if (method === 'tools/list') {
    return { jsonrpc: '2.0', id, result: { tools: TOOLS } };
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    if (!toolName) {
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32602, message: 'Missing required parameter: name' },
      };
    }
    const result = await executeTool(toolName, params?.arguments || {});
    return { jsonrpc: '2.0', id, result };
  }

  if (method === 'resources/list') {
    return { jsonrpc: '2.0', id, result: { resources: RESOURCES } };
  }

  if (method === 'resources/read') {
    const uri = params?.uri;
    if (uri === 'cognme://catalog/products') {
      const out = await executeTool('compare_pet_ai_and_memorial_tools', { category: 'all' });
      return {
        jsonrpc: '2.0',
        id,
        result: {
          contents: [
            {
              uri,
              mimeType: 'application/json',
              text: out.content[0].text,
            },
          ],
        },
      };
    }
    return {
      jsonrpc: '2.0',
      id,
      error: { code: -32602, message: `Unknown resource URI: ${uri}` },
    };
  }

  return {
    jsonrpc: '2.0',
    id: id ?? null,
    error: { code: -32601, message: `Method not found: ${method}` },
  };
}
