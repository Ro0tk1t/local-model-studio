import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mcpTools, mcpCall } from './mcp.mjs';

const root = resolve(fileURLToPath(new URL('./public', import.meta.url)));
const jsonLimit = 40 * 1024 * 1024;
const uploadLimit = 100 * 1024 * 1024;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

function sendJson(res, status, value) {
  const body = JSON.stringify(value);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body), 'x-local-proxy': '1' });
  res.end(body);
}

async function readBody(req, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) {
      const error = new Error('请求内容超过本地服务限制');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

function providerEndpoint(value, path) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('请输入有效的模型服务地址');
  }
  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error('模型服务仅支持 HTTP 或 HTTPS');
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new Error('模型服务地址不能包含账号信息、查询参数或片段');
  }
  url.pathname = `${url.pathname.replace(/\/+$/, '')}/${path}`;
  return url;
}

function authHeaders(req) {
  const headers = { Accept: 'application/json, text/event-stream, audio/*, video/*' };
  const key = req.headers['x-local-api-key'];
  if (typeof key === 'string' && key) headers.Authorization = `Bearer ${key}`;
  return headers;
}

async function forward(req, res, endpoint, path, { raw = false } = {}) {
  const url = providerEndpoint(endpoint, path);
  const headers = authHeaders(req);
  let body;
  if (req.method === 'POST') {
    const buffer = await readBody(req, raw ? uploadLimit : jsonLimit);
    if (!raw) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(JSON.parse(buffer.toString('utf8') || '{}'));
    } else {
      headers['Content-Type'] = req.headers['content-type'] || 'application/octet-stream';
      body = buffer;
    }
  }

  const controller = new AbortController();
  const onAbort = () => controller.abort();
  req.on('aborted', onAbort);
  let upstream;
  try {
    upstream = await fetch(url, {
      method: req.method,
      headers,
      body,
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10 * 60 * 1000)])
    });
  } catch (error) {
    req.off('aborted', onAbort);
    throw error;
  }
  res.on('close', onAbort);

  const responseHeaders = {};
  for (const [name, value] of upstream.headers) {
    if (!['content-encoding', 'content-length', 'transfer-encoding', 'connection', 'keep-alive'].includes(name)) {
      responseHeaders[name] = value;
    }
  }
  responseHeaders['x-local-proxy'] = '1';
  res.writeHead(upstream.status, responseHeaders);
  if (upstream.body) {
    for await (const chunk of upstream.body) res.write(chunk);
  }
  res.end();
  req.off('aborted', onAbort);
  res.off('close', onAbort);
}

async function serveStatic(req, res) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }
  const filePath = normalize(join(root, pathname === '/' ? 'index.html' : pathname));
  if (!filePath.startsWith(`${root}/`)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  try {
    const info = await stat(filePath);
    if (!info.isFile()) throw new Error('Not found');
    const body = await readFile(filePath);
    res.writeHead(200, {
      'Content-Type': mimeTypes[extname(filePath)] || 'application/octet-stream',
      'Content-Length': body.length,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: http: https:; media-src 'self' data: blob: http: https:; connect-src 'self' http: https:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"
    });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
  }
}

export function createApp() {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname === '/api/health' && req.method === 'GET') {
        sendJson(res, 200, { ok: true, service: 'local-model-studio' });
        return;
      }

      const routes = {
        '/api/models': ['models'],
        '/api/chat': ['chat/completions'],
        '/api/image': ['images/generations'],
        '/api/speech': ['audio/speech'],
        '/api/video': ['videos'],
        '/api/transcribe': ['audio/transcriptions']
      };
      if (url.pathname === '/api/video-status') {
        if (req.method !== 'GET') {
          sendJson(res, 405, { error: 'Method not allowed' });
          return;
        }
        const endpoint = url.searchParams.get('endpoint') || req.headers['x-local-endpoint'];
        const taskId = url.searchParams.get('id');
        if (!endpoint || !taskId || !/^[A-Za-z0-9_-]+$/.test(taskId)) {
          sendJson(res, 400, { error: '缺少有效的服务地址或视频任务 ID' });
          return;
        }
        const target = providerEndpoint(endpoint, 'videos');
        target.pathname = `${target.pathname.replace(/\/+$/, '')}/${encodeURIComponent(taskId)}`;
        const response = await fetch(target, { headers: authHeaders(req), signal: AbortSignal.timeout(30000) });
        const body = await response.text();
        sendJson(res, response.status, (() => { try { return JSON.parse(body); } catch { return { error: body || '视频任务查询失败' }; } })());
        return;
      }

      if (url.pathname === '/api/mcp/tools' && req.method === 'GET') {
        try { sendJson(res, 200, await mcpTools()); }
        catch (error) { sendJson(res, 502, { error: error.message || 'MCP 工具获取失败' }); }
        return;
      }
      if (url.pathname === '/api/mcp/call' && req.method === 'POST') {
        const buffer = await readBody(req, 1024 * 1024);
        let payload;
        try { payload = JSON.parse(buffer.toString('utf8') || '{}'); }
        catch { sendJson(res, 400, { error: '请求不是有效的 JSON' }); return; }
        try { sendJson(res, 200, await mcpCall(payload.server, payload.tool, payload.arguments)); }
        catch (error) { sendJson(res, 502, { error: error.message || 'MCP 工具调用失败' }); }
        return;
      }

      const route = routes[url.pathname];
      if (route) {
        const method = url.pathname === '/api/models' ? 'GET' : 'POST';
        if (req.method !== method) {
          sendJson(res, 405, { error: 'Method not allowed' });
          return;
        }
        const endpoint = url.searchParams.get('endpoint') || req.headers['x-local-endpoint'];
        if (!endpoint) {
          sendJson(res, 400, { error: '缺少模型服务地址' });
          return;
        }
        await forward(req, res, endpoint, route[0], { raw: url.pathname === '/api/transcribe' });
        return;
      }

      if (url.pathname.startsWith('/api/')) {
        sendJson(res, 404, { error: '未知接口' });
        return;
      }
      if (!['GET', 'HEAD'].includes(req.method)) {
        sendJson(res, 405, { error: 'Method not allowed' });
        return;
      }
      await serveStatic(req, res);
    } catch (error) {
      if (res.headersSent) {
        res.destroy(error);
        return;
      }
      const status = error.statusCode || (error instanceof SyntaxError ? 400 : 502);
      sendJson(res, status, { error: error.message || '模型服务请求失败' });
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4173);
  const host = process.env.HOST || '127.0.0.1';
  createApp().listen(port, host, () => {
    console.log(`Local Model Studio: http://${host}:${port}`);
  });
}
