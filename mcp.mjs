import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const configPath = process.env.MCP_CONFIG_PATH || join(root, 'mcp.json');

const PROTOCOL_VERSION = '2024-11-05';
const LIST_TIMEOUT_MS = 20000;
const CALL_TIMEOUT_MS = 180000;

function jsonRpcId(client) {
  client.nextId += 1;
  return client.nextId;
}

function withTimeout(promise, ms, label) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(`${label}超时（${Math.round(ms / 1000)}s）`)), ms))
  ]);
}

class McpError extends Error {}

function createClient(name, config) {
  const client = {
    name,
    config,
    transport: config.transport,
    status: '未连接',
    error: '',
    tools: [],
    session: null,
    nextId: 0,
    pending: new Map(),
    closed: false
  };
  return client;
}

function sanitizeToken(value) {
  return String(value || '').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 40) || 'srv';
}

export function mcpFunctionName(server, tool) {
  return `mcp_${sanitizeToken(server)}_${sanitizeToken(tool)}`.slice(0, 64);
}

function stdioRequest(client, method, params, timeoutMs) {
  return new Promise((resolve, reject) => {
    const id = jsonRpcId(client);
    const timer = setTimeout(() => {
      client.pending.delete(id);
      reject(new McpError(`${client.name} ${method} 超时`));
    }, timeoutMs);
    client.pending.set(id, { resolve, reject, timer, method });
    client.child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
  });
}

function stdioConnect(client) {
  return new Promise((resolve, reject) => {
    const args = Array.isArray(client.config.args) ? client.config.args.map(String) : [];
    let child;
    try {
      child = spawn(client.config.command, args, {
        cwd: root,
        env: { ...process.env, ...(client.config.env || {}) },
        stdio: ['pipe', 'pipe', 'pipe']
      });
    } catch (error) {
      reject(new McpError(`无法启动 ${client.name}：${error.message}`));
      return;
    }
    client.child = child;
    client.bootTimeout = setTimeout(() => {
      if (!client.connected) reject(new McpError(`${client.name} 启动超时`));
    }, LIST_TIMEOUT_MS);
    let buffer = '';
    let stderrTail = '';
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
      buffer += chunk;
      let index;
      while ((index = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, index).trim();
        buffer = buffer.slice(index + 1);
        if (!line) continue;
        let message;
        try { message = JSON.parse(line); } catch { continue; }
        const pending = client.pending.get(message.id);
        if (!pending) continue;
        client.pending.delete(message.id);
        clearTimeout(pending.timer);
        if (message.error) pending.reject(new McpError(`${pending.method}: ${message.error.message || JSON.stringify(message.error)}`));
        else pending.resolve(message.result);
      }
    });
    child.stderr.setEncoding('utf8');
    child.stderr.on('data', (chunk) => {
      stderrTail = (stderrTail + chunk).slice(-2000);
    });
    child.on('error', (error) => {
      if (!client.connected) reject(new McpError(`无法启动 ${client.name}：${error.message}`));
      else stdioFail(client, `进程错误：${error.message}`);
    });
    child.on('exit', (code) => {
      if (!client.connected) reject(new McpError(`${client.name} 启动即退出（code ${code}）${stderrTail ? `：${stderrTail.trim().slice(-400)}` : ''}`));
      else stdioFail(client, `进程已退出（code ${code}）`);
    });
    child.once('spawn', () => resolve());
  });
}

function stdioFail(client, message) {
  client.status = '错误';
  client.error = message;
  client.connected = false;
  clearTimeout(client.bootTimeout);
  for (const [, pending] of client.pending) {
    clearTimeout(pending.timer);
    pending.reject(new McpError(message));
  }
  client.pending.clear();
  try { client.child?.kill(); } catch { /* already dead */ }
}

async function stdioInitialize(client) {
  await stdioConnect(client);
  client.connected = true;
  clearTimeout(client.bootTimeout);
  const result = await stdioRequest(client, 'initialize', {
    protocolVersion: PROTOCOL_VERSION,
    capabilities: {},
    clientInfo: { name: 'local-model-studio', version: '1.0.0' }
  }, LIST_TIMEOUT_MS);
  client.status = '已连接';
  client.session = result?.serverInfo?.name || null;
  client.child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`);
}

function httpRequest(client, method, params, timeoutMs) {
  const id = jsonRpcId(client);
  const payload = { jsonrpc: '2.0', id, method, params };
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    ...(client.config.headers || {})
  };
  if (client.session) headers['mcp-session-id'] = client.session;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(client.config.url, { method: 'POST', headers, body: JSON.stringify(payload), signal: controller.signal })
    .then(async (response) => {
      const session = response.headers.get('mcp-session-id');
      if (session) client.session = session;
      if (response.status === 202) return null;
      if (!response.ok) {
        const text = await response.text().catch(() => '');
        throw new McpError(`${client.name} HTTP ${response.status}${text ? `：${text.slice(-400)}` : ''}`);
      }
      const contentType = response.headers.get('content-type') || '';
      const raw = await response.text();
      if (contentType.includes('text/event-stream')) {
        for (const line of raw.split(/\r?\n/)) {
          if (!line.startsWith('data:')) continue;
          const data = line.slice(5).trim();
          if (!data || data === '[DONE]') continue;
          try {
            const message = JSON.parse(data);
            if (message.id === id) {
              if (message.error) throw new McpError(`${method}: ${message.error.message || JSON.stringify(message.error)}`);
              return message.result;
            }
          } catch (error) {
            if (error instanceof McpError) throw error;
          }
        }
        return null;
      }
      const message = JSON.parse(raw);
      if (message.error) throw new McpError(`${method}: ${message.error.message || JSON.stringify(message.error)}`);
      return message.result;
    })
    .catch((error) => {
      if (error.name === 'AbortError') throw new McpError(`${client.name} ${method} 超时`);
      throw error;
    })
    .finally(() => clearTimeout(timer));
}

async function httpInitialize(client) {
  const result = await httpRequest(client, 'initialize', {
    protocolVersion: PROTOCOL_VERSION,
    capabilities: {},
    clientInfo: { name: 'local-model-studio', version: '1.0.0' }
  }, LIST_TIMEOUT_MS);
  client.connected = true;
  client.status = '已连接';
  await httpRequest(client, 'notifications/initialized', undefined, LIST_TIMEOUT_MS).catch(() => null);
  return result;
}

async function clientInitialize(client) {
  if (client.connected) return;
  client.error = '';
  if (client.transport === 'stdio') await stdioInitialize(client);
  else await httpInitialize(client);
}

async function clientListTools(client) {
  await clientInitialize(client);
  const result = client.transport === 'stdio'
    ? await stdioRequest(client, 'tools/list', {}, LIST_TIMEOUT_MS)
    : await httpRequest(client, 'tools/list', {}, LIST_TIMEOUT_MS);
  client.tools = (Array.isArray(result?.tools) ? result.tools : [])
    .filter((tool) => tool && typeof tool.name === 'string');
  client.status = client.tools.length ? `已连接 · ${client.tools.length} 个工具` : '已连接 · 无工具';
}

async function clientCallTool(client, tool, args) {
  await clientInitialize(client);
  const call = client.transport === 'stdio'
    ? stdioRequest(client, 'tools/call', { name: tool, arguments: args || {} }, CALL_TIMEOUT_MS)
    : httpRequest(client, 'tools/call', { name: tool, arguments: args || {} }, CALL_TIMEOUT_MS);
  const result = await call;
  const parts = Array.isArray(result?.content) ? result.content : [];
  const text = parts
    .map((part) => {
      if (part?.type === 'text') return part.text || '';
      if (part?.type === 'resource' && part.resource?.text) return part.resource.text;
      return part?.type ? `[${part.type} 内容]` : '';
    })
    .filter(Boolean)
    .join('\n');
  return { ok: !result?.isError, text: text || (result?.isError ? '工具返回错误' : '') };
}

let configSignature = '';
let clients = new Map();

export function mcpShutdown() {
  for (const client of clients.values()) {
    client.connected = false;
    for (const [, pending] of client.pending) {
      clearTimeout(pending.timer);
      pending.reject(new McpError('服务已关闭'));
    }
    client.pending.clear();
    try { client.child?.kill(); } catch { /* already dead */ }
  }
}

process.on('exit', () => {
  for (const client of clients.values()) {
    try { client.child?.kill(); } catch { /* already dead */ }
  }
});

async function loadConfig() {
  let raw;
  try {
    raw = await readFile(configPath, 'utf8');
  } catch {
    if (configSignature !== 'missing') {
      configSignature = 'missing';
      for (const client of clients.values()) stdioFailSafe(client);
      clients = new Map();
    }
    return [];
  }
  if (raw === configSignature) return [...clients.values()];
  configSignature = raw;
  for (const client of clients.values()) stdioFailSafe(client);
  clients = new Map();
  let parsed;
  try { parsed = JSON.parse(raw); } catch (error) {
    throw new McpError(`mcp.json 解析失败：${error.message}`);
  }
  for (const [name, config] of Object.entries(parsed?.servers || {})) {
    if (!config || config.disabled === true) continue;
    const transport = config.transport === 'http' ? 'http' : 'stdio';
    if (transport === 'stdio' && typeof config.command !== 'string') continue;
    if (transport === 'http' && typeof config.url !== 'string') continue;
    clients.set(name, createClient(name, { ...config, transport }));
  }
  return [...clients.values()];
}

function stdioFailSafe(client) {
  if (client.transport === 'stdio') stdioFail(client, '配置已变更');
  client.connected = false;
}

export async function mcpTools() {
  const list = await loadConfig();
  const servers = [];
  const tools = [];
  await Promise.all(list.map(async (client) => {
    try {
      await clientListTools(client);
    } catch (error) {
      client.status = '错误';
      client.error = error instanceof McpError ? error.message : String(error.message || error);
      client.connected = false;
    }
  }));
  for (const client of list) {
    servers.push({ name: client.name, transport: client.transport, status: client.status, error: client.error || undefined });
    for (const tool of client.tools) {
      tools.push({
        server: client.name,
        name: tool.name,
        description: typeof tool.description === 'string' ? tool.description : '',
        inputSchema: tool.inputSchema && typeof tool.inputSchema === 'object' ? tool.inputSchema : { type: 'object', properties: {} },
        functionName: mcpFunctionName(client.name, tool.name)
      });
    }
  }
  return { servers, tools };
}

export async function mcpCall(serverName, toolName, args) {
  if (typeof serverName !== 'string' || typeof toolName !== 'string') throw new McpError('缺少 server 或 tool 参数');
  if (args !== undefined && (typeof args !== 'object' || args === null || Array.isArray(args))) throw new McpError('arguments 必须是对象');
  await loadConfig();
  const client = clients.get(serverName);
  if (!client) throw new McpError(`未知 MCP 服务器：${serverName}`);
  try {
    return await clientCallTool(client, toolName, args);
  } catch (error) {
    client.status = '错误';
    client.error = error instanceof McpError ? error.message : String(error.message || error);
    client.connected = false;
    throw error;
  }
}
