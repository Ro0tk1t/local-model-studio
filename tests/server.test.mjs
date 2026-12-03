import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { createApp } from '../server.mjs';

let upstream;
let app;
let upstreamUrl;
let appUrl;
let authorization;
let lastChat;
let multipartType;

upstream = createServer(async (req, res) => {
  if (req.url === '/v1/models') {
    authorization = req.headers.authorization;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ data: [{ id: 'vision-local' }, { id: 'tts-local' }] }));
    return;
  }
  if (req.url === '/v1/chat/completions') {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    lastChat = JSON.parse(Buffer.concat(chunks).toString());
    res.setHeader('Content-Type', 'text/event-stream');
    res.end('data: {"choices":[{"delta":{"content":"本地"}}]}\n\ndata: {"choices":[{"delta":{"content":"回复"}}]}\n\ndata: [DONE]\n\n');
    return;
  }
  if (req.url === '/v1/images/generations') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ data: [{ b64_json: 'aW1hZ2U=' }] }));
    return;
  }
  if (req.url === '/v1/audio/speech') {
    res.setHeader('Content-Type', 'audio/mpeg');
    res.end(Buffer.from([0x49, 0x44, 0x33, 0x04]));
    return;
  }
  if (req.url === '/v1/audio/transcriptions') {
    multipartType = req.headers['content-type'];
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    assert.match(Buffer.concat(chunks).toString(), /filename="sample.wav"/);
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ text: '本地音频转写' }));
    return;
  }
  if (req.url === '/v1/videos' && req.method === 'POST') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ id: 'vid_123', status: 'queued' }));
    return;
  }
  if (req.url === '/v1/videos/vid_123' && req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ id: 'vid_123', status: 'completed', url: 'http://127.0.0.1/result.mp4' }));
    return;
  }
  res.writeHead(404).end();
});

app = createApp();
upstream.listen(0, '127.0.0.1');
app.listen(0, '127.0.0.1');
await Promise.all([once(upstream, 'listening'), once(app, 'listening')]);
upstreamUrl = `http://127.0.0.1:${upstream.address().port}/v1`;
appUrl = `http://127.0.0.1:${app.address().port}`;

test.after(() => Promise.all([
  new Promise((resolve) => app.close(resolve)),
  new Promise((resolve) => upstream.close(resolve))
]));

test('serves the application and health endpoint locally', async () => {
  const health = await fetch(`${appUrl}/api/health`);
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { ok: true, service: 'local-model-studio' });

  const page = await fetch(`${appUrl}/`);
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-security-policy'), /frame-ancestors 'none'/);
  assert.match(await page.text(), /Local Studio/);
});

test('discovers models and forwards the API key only to the configured provider', async () => {
  const response = await fetch(`${appUrl}/api/models?endpoint=${encodeURIComponent(upstreamUrl)}`, {
    headers: { 'x-local-api-key': 'local-secret' }
  });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.deepEqual(body.data.map((item) => item.id), ['vision-local', 'tts-local']);
  assert.equal(authorization, 'Bearer local-secret');
});

test('proxies multimodal chat messages and streams the response', async () => {
  const request = {
    model: 'vision-local',
    stream: true,
    messages: [{
      role: 'user',
      content: [
        { type: 'text', text: '分析这些内容' },
        { type: 'image_url', image_url: { url: 'data:image/png;base64,aW1hZ2U=' } },
        { type: 'input_audio', input_audio: { data: 'YXVkaW8=', format: 'wav' } },
        { type: 'video_url', video_url: { url: 'data:video/mp4;base64,dmlkZW8=' } }
      ]
    }]
  };
  const response = await fetch(`${appUrl}/api/chat?endpoint=${encodeURIComponent(upstreamUrl)}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(request)
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/event-stream/);
  assert.equal(await response.text(), 'data: {"choices":[{"delta":{"content":"本地"}}]}\n\ndata: {"choices":[{"delta":{"content":"回复"}}]}\n\ndata: [DONE]\n\n');
  assert.equal(lastChat.messages[0].content.length, 4);
  assert.equal(lastChat.messages[0].content[2].type, 'input_audio');
});

test('supports image, speech, transcription, and video generation endpoints', async () => {
  const endpoint = encodeURIComponent(upstreamUrl);
  const image = await fetch(`${appUrl}/api/image?endpoint=${endpoint}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: 'a local image' })
  });
  assert.equal((await image.json()).data[0].b64_json, 'aW1hZ2U=');

  const speech = await fetch(`${appUrl}/api/speech?endpoint=${endpoint}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ input: 'hello' })
  });
  assert.equal(speech.headers.get('content-type'), 'audio/mpeg');
  assert.deepEqual([...new Uint8Array(await speech.arrayBuffer())], [0x49, 0x44, 0x33, 0x04]);

  const form = new FormData();
  form.append('model', 'vision-local');
  form.append('file', new Blob(['RIFF'], { type: 'audio/wav' }), 'sample.wav');
  const transcript = await fetch(`${appUrl}/api/transcribe?endpoint=${endpoint}`, { method: 'POST', body: form });
  assert.match(multipartType, /^multipart\/form-data; boundary=/);
  assert.equal((await transcript.json()).text, '本地音频转写');

  const created = await fetch(`${appUrl}/api/video?endpoint=${endpoint}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: 'a local video' })
  });
  assert.equal((await created.json()).id, 'vid_123');
  const status = await fetch(`${appUrl}/api/video-status?endpoint=${endpoint}&id=vid_123`);
  assert.equal((await status.json()).status, 'completed');
});

test('rejects invalid endpoints and path traversal', async () => {
  const invalid = await fetch(`${appUrl}/api/models?endpoint=file:///etc/passwd`);
  assert.equal(invalid.status, 502);
  assert.match((await invalid.json()).error, /HTTP/);

  const traversal = await fetch(`${appUrl}/%2e%2e%2fserver.mjs`);
  assert.equal(traversal.status, 403);
});
