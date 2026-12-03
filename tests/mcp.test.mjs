import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

process.env.MCP_CONFIG_PATH = join(await mkdtemp(join(tmpdir(), 'lms-mcp-')), 'mcp.json');

const { createApp } = await import('../server.mjs');
const { mcpFunctionName, mcpShutdown } = await import('../mcp.mjs');

const httpMcp = createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    const message = JSON.parse(body);
    let result;
    if (message.method === 'initialize') {
      res.setHeader('mcp-session-id', 'sess-123');
      result = { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'remote-test', version: '1.0.0' } };
    } else if (message.method === 'tools/list') {
      assert.equal(req.headers['mcp-session-id'], 'sess-123');
      result = { tools: [{ name: 'add', description: '两数相加', inputSchema: { type: 'object', properties: { a: { type: 'number' }, b: { type: 'number' } }, required: ['a', 'b'] } }] };
    } else if (message.method === 'tools/call') {
      assert.equal(req.headers['mcp-session-id'], 'sess-123');
      result = { content: [{ type: 'text', text: `和是 ${message.params.arguments.a + message.params.arguments.b}` }] };
    } else {
      res.writeHead(400).end('{}');
      return;
    }
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ jsonrpc: '2.0', id: message.id, result }));
  });
});

const app = createApp();
httpMcp.listen(0, '127.0.0.1');
app.listen(0, '127.0.0.1');
await Promise.all([once(httpMcp, 'listening'), once(app, 'listening')]);
const appUrl = `http://127.0.0.1:${app.address().port}`;
const httpMcpUrl = `http://127.0.0.1:${httpMcp.address().port}`;

await writeFile(process.env.MCP_CONFIG_PATH, JSON.stringify({
  servers: {
    demo: { transport: 'stdio', command: process.execPath, args: [join(import.meta.dirname, '..', 'examples', 'mcp-demo-server.mjs')] },
    remote: { transport: 'http', url: httpMcpUrl }
  }
}));

test.after(async () => {
  mcpShutdown();
  await Promise.all([new Promise((resolve) => app.close(resolve)), new Promise((resolve) => httpMcp.close(resolve))]);
  await rm(process.env.MCP_CONFIG_PATH ? join(process.env.MCP_CONFIG_PATH, '..') : '', { recursive: true, force: true });
});

test('lists tools from stdio and http MCP servers', async () => {
  const response = await fetch(`${appUrl}/api/mcp/tools`);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.servers.length, 2);
  const demo = body.servers.find((item) => item.name === 'demo');
  const remote = body.servers.find((item) => item.name === 'remote');
  assert.match(demo.status, /已连接 · 2 个工具/);
  assert.match(remote.status, /已连接 · 1 个工具/);
  const names = body.tools.map((tool) => tool.functionName);
  assert.deepEqual(names, [mcpFunctionName('demo', 'echo'), mcpFunctionName('demo', 'now'), mcpFunctionName('remote', 'add')]);
});

test('calls tools on both transports and reports errors', async () => {
  const echo = await fetch(`${appUrl}/api/mcp/call`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ server: 'demo', tool: 'echo', arguments: { text: '你好' } })
  });
  assert.deepEqual(await echo.json(), { ok: true, text: 'echo：你好' });

  const add = await fetch(`${appUrl}/api/mcp/call`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ server: 'remote', tool: 'add', arguments: { a: 2, b: 3 } })
  });
  assert.deepEqual(await add.json(), { ok: true, text: '和是 5' });

  const missing = await fetch(`${appUrl}/api/mcp/call`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ server: 'nope', tool: 'x' })
  });
  assert.equal(missing.status, 502);
  assert.match((await missing.json()).error, /未知 MCP 服务器/);
});
