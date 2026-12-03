const icons = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  chat: '<path d="M20 15a3 3 0 0 1-3 3H9l-5 3v-6a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3z"/><path d="M8 9h8M8 13h5"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/>',
  shield: '<path d="M12 3 4.5 6v5c0 4.7 3 8 7.5 10 4.5-2 7.5-5.3 7.5-10V6z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z"/>',
  chevron: '<path d="m8 10 4 4 4-4"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>',
  audio: '<path d="M4 13v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="12" width="4" height="7" rx="2"/><rect x="17" y="12" width="4" height="7" rx="2"/>',
  video: '<rect x="3" y="5" width="13" height="14" rx="3"/><path d="m16 10 5-3v10l-5-3z"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  arrowUp: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  paperclip: '<path d="m20.5 11.5-8.8 8.8a6 6 0 0 1-8.5-8.5l9.5-9.5a4 4 0 0 1 5.7 5.7l-9.5 9.5a2 2 0 0 1-2.8-2.8l8.8-8.8"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  text: '<path d="M4 6h16M4 11h12M4 16h9M18 14v6m-3-3 3 3 3-3"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  server: '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>',
  key: '<circle cx="8" cy="15" r="5"/><path d="m11.5 11.5 8-8M16 7l3 3M14 9l2 2"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6.1 7a7 7 0 0 1 11.7-1L20 9M4 15l2.2 3A7 7 0 0 0 18 17"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  bot: '<rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 3v4M8 12h.01M16 12h.01M9 16h6"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>'
};

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.file}</svg>`;
$$('[data-icon]').forEach((node) => { node.innerHTML = icon(node.dataset.icon); });

const storage = {
  get(key, fallback) {
    try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* storage may be unavailable */ }
  },
  getSession(key) {
    try { return sessionStorage.getItem(key) || ''; } catch { return ''; }
  },
  setSession(key, value) {
    try { sessionStorage.setItem(key, value); } catch { /* storage may be unavailable */ }
  }
};

function storedJson(key, fallback) {
  try { return JSON.parse(storage.get(key, 'null')) || fallback; }
  catch { return fallback; }
}

const localProxy = ['localhost', '127.0.0.1', '::1', '[::1]'].includes(window.location.hostname);
const defaultEndpoint = localProxy ? 'http://127.0.0.1:9931/v1' : '';
let proxyAvailable = localProxy;
let proxyDemoted = false;

function demoteToDirectMode() {
  proxyAvailable = false;
  if (!state.endpoint.trim() || state.endpoint === defaultEndpoint) {
    state.endpoint = `${window.location.origin}/v1`;
    storage.set('localStudio.endpoint', state.endpoint);
  }
  $('#sideEndpoint').textContent = endpointLabel(state.endpoint);
  configureConnectionMode();
  if (!proxyDemoted) {
    proxyDemoted = true;
    toast(`当前页面没有本地代理接口，已改为浏览器直连 ${endpointLabel(state.endpoint)}`);
  }
}
const providerPaths = {
  '/api/models': 'models',
  '/api/chat': 'chat/completions',
  '/api/image': 'images/generations',
  '/api/speech': 'audio/speech',
  '/api/transcribe': 'audio/transcriptions',
  '/api/video': 'videos',
  '/api/video-status': 'videos'
};

const state = {
  endpoint: storage.get('localStudio.endpoint', defaultEndpoint),
  model: storage.get('localStudio.model', ''),
  modelAliases: storedJson('localStudio.modelAliases', {}),
  thinkingEffort: storage.get('localStudio.thinkingEffort', 'medium'),
  mcpEnabled: storage.get('localStudio.mcpEnabled', '') === '1',
  mcpTools: [],
  mcpRegistry: {},
  mcpRemote: storedJson('localStudio.mcpRemote', []),
  mcpStatus: [],
  sessionFilter: '',
  apiKey: storage.getSession('localStudio.apiKey'),
  models: [],
  modelCapabilities: {},
  sessions: [],
  activeSessionId: storage.get('localStudio.activeSession', ''),
  messages: [],
  attachments: [],
  generating: false,  abortController: null,
  recorder: null,
  recordStream: null,
  recordChunks: [],
  recordTimer: null,
  recordStartedAt: 0,
  discardRecording: false,
  currentView: 'chat'
};

const prompt = $('#prompt');
const messages = $('#messages');
const sendButton = $('#sendButton');
const stopButton = $('#stopButton');
const settingsDialog = $('#settingsDialog');
const sessionsDialog = $('#sessionsDialog');
const mcpDialog = $('#mcpDialog');

const sessionDatabase = {
  connection: null,
  open() {
    if (typeof indexedDB === 'undefined') return Promise.reject(new Error('IndexedDB unavailable'));
    if (!this.connection) {
      this.connection = new Promise((resolve, reject) => {
        const request = indexedDB.open('local-model-studio', 1);
        request.onupgradeneeded = () => request.result.createObjectStore('sessions', { keyPath: 'id' });
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    }
    return this.connection;
  },
  async list() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const request = db.transaction('sessions').objectStore('sessions').getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },
  async put(session) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('sessions', 'readwrite');
      transaction.objectStore('sessions').put(session);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
    });
  },
  async remove(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('sessions', 'readwrite');
      transaction.objectStore('sessions').delete(id);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
    });
  }
};

let sessionPersistence = true;
let draftSaveTimer = 0;

function toast(message, type = 'success') {
  const node = document.createElement('div');
  node.className = `toast${type === 'error' ? ' error' : ''}`;
  node.innerHTML = icon(type === 'error' ? 'alert' : 'check');
  const text = document.createElement('span');
  text.textContent = message;
  node.append(text);
  $('#toastRegion').append(node);
  setTimeout(() => node.remove(), type === 'error' ? 6500 : 3500);
}

function endpointLabel(value) {
  try {
    const url = new URL(value);
    return `${url.host}${url.pathname === '/' ? '' : url.pathname}`;
  } catch { return value; }
}

function setConnection(status, text) {
  $$('.status-light').forEach((node) => node.classList.remove('online', 'offline'));
  if (status) $$('.status-light').forEach((node) => node.classList.add(status));
  $('#sideStatusText').textContent = text;
  $('#dialogStatusText').textContent = text;
}

function configureConnectionMode() {
  const hosted = !proxyAvailable;
  $('#settingsTitle').textContent = hosted ? '连接模型服务' : '连接本地模型';
  $('#privacyTitle').textContent = hosted ? '浏览器直连模型服务' : '数据留在你的设备';
  $('#privacyBody').textContent = hosted
    ? '附件和提示词由浏览器发送到你配置的服务；公网页面无法访问本机 127.0.0.1。'
    : '请求通过本机代理直达模型服务，不经过第三方云端。';
  $('#modeNoteText').textContent = hosted
    ? '浏览器直连所填服务地址，HTTP 与 HTTPS 均可，需服务允许浏览器跨域（CORS）。'
    : '多模态能力由所选模型决定；不支持的类型会在模型端明确报错。';
  $('#connectionCaptionText').textContent = hosted ? '浏览器直连 HTTPS 服务 · 需允许 CORS' : '仅连接你配置的本地服务';
  $('#mediaRouting').innerHTML = hosted ? '浏览器直连<br><strong>HTTPS 服务</strong>' : '全部通过<br><strong>本机代理</strong>';
  $('#sidebarVersion').textContent = hosted ? 'OPENAI COMPATIBLE · HTTPS DIRECT' : 'LOCAL-FIRST · OPENAI COMPATIBLE';
  $('#connectionDescription').textContent = hosted
    ? '填写可公网访问的 HTTPS OpenAI 兼容服务，或本机/内网 HTTP 服务（localhost、10.x、172.16–31.x、192.168.x）；HTTP 地址需确认服务允许浏览器跨域请求。'
    : '支持 Ollama、LM Studio、llama.cpp 及其他 OpenAI 兼容服务。默认使用 Ollama 的 OpenAI 兼容端口。';
  $('#endpointLabelText').textContent = hosted ? 'HTTPS 服务地址' : '服务地址';
  $('#endpointHint').textContent = hosted
    ? '例如 https://models.example.com/v1；也支持本机/内网 HTTP（localhost、192.168.x 等），浏览器可能需在站点设置中允许“不安全内容”。'
    : '填写 API 根地址，通常以 /v1 结尾。';
  $('#apiKeyHint').textContent = hosted
    ? '仅保存在当前浏览器会话，并随请求发送给所填服务。'
    : '为保护凭据，关闭页面后需要重新输入。';
  $('#endpointInput').placeholder = hosted ? 'https://models.example.com/v1' : 'http://127.0.0.1:11434/v1';
  $('#sideEndpoint').textContent = state.endpoint ? endpointLabel(state.endpoint) : '尚未配置 HTTPS 服务';
  setConnection('', hosted ? '请配置 HTTPS 模型服务' : '检查本地服务');
}

function shortModelName(model) {
  if (!model) return '本地模型';
  const snapshotName = model.match(/models--.+?--([^/]+)\/snapshots\//)?.[1];
  return snapshotName || model.split('/').filter(Boolean).pop() || '本地模型';
}

function modelDisplayName(model = state.model) {
  return state.modelAliases[model]?.trim() || shortModelName(model);
}

function currentSession() {
  return state.sessions.find((session) => session.id === state.activeSessionId);
}

async function persistSession(session) {
  if (!sessionPersistence) return;
  try { await sessionDatabase.put(session); }
  catch {
    sessionPersistence = false;
    toast('浏览器无法保存会话，本次内容仍保留在当前页面', 'error');
  }
}

function saveCurrentSession() {
  const session = currentSession();
  if (!session) return;
  session.model = state.model;
  session.messages = state.messages;
  session.attachments = state.attachments;
  session.draft = prompt.value;
  session.updatedAt = Date.now();
  persistSession(session);
}

function scheduleSessionSave() {
  clearTimeout(draftSaveTimer);
  const sessionId = state.activeSessionId;
  draftSaveTimer = setTimeout(() => {
    if (state.activeSessionId === sessionId) saveCurrentSession();
  }, 250);
}

function modelModality(kind, modality) {
  const caps = state.modelCapabilities[state.model];
  if (!caps) return null;
  return (caps[kind] || []).includes(modality);
}

function capabilitySummary(name) {
  const caps = state.modelCapabilities[name];
  if (!caps) return '';
  const modalityLabel = { image: '图像', audio: '音频', video: '视频' };
  const fmt = (list) => (list || []).filter((m) => m !== 'text').map((m) => modalityLabel[m] || m);
  const parts = [];
  const inputExtra = fmt(caps.input);
  const outputExtra = fmt(caps.output);
  if (inputExtra.length) parts.push(`输入 ${inputExtra.join('/')}`);
  if (outputExtra.length) parts.push(`输出 ${outputExtra.join('/')}`);
  return parts.length ? parts.join(' · ') : '纯文本';
}

function updateModelLabel() {
  $('#modelLabel').textContent = state.model ? modelDisplayName() : '选择模型';
  $('#modelChip').title = state.model ? `当前模型：${state.model}${capabilitySummary(state.model) ? ' · ' + capabilitySummary(state.model) : ''}` : '配置模型';
  $$('.message.assistant').forEach((node) => {
    const name = $('.message-meta strong', node);
    if (name) name.textContent = modelDisplayName(node.dataset.model || state.model);
  });
}

function updateModelAliasInput() {
  $('#modelAliasInput').value = state.modelAliases[$('#modelInput').value.trim()] || '';
}

async function responseError(response) {
  const text = await response.text();
  try {
    const data = JSON.parse(text);
    if (typeof data.error === 'string') return data.error;
    if (data.error?.message) return data.error.message;
    if (data.message) return data.message;
  } catch { /* use plain text */ }
  return text || `请求失败（HTTP ${response.status}）`;
}

function isPrivateEndpointHost(hostname) {
  if (['localhost', '::1', '[::1]'].includes(hostname)) return true;
  return /^(127|10)\.\d+\.\d+\.\d+$/.test(hostname)
    || /^192\.168\.\d+\.\d+$/.test(hostname)
    || /^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(hostname);
}

function normalizedEndpoint(value) {
  let url;
  try { url = new URL(value); }
  catch { throw new Error('请输入有效的模型服务地址'); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('模型服务仅支持 HTTP 或 HTTPS');
  //if (!localProxy && url.protocol !== 'https:' && !isPrivateEndpointHost(url.hostname)) throw new Error('公网页面仅支持 HTTPS，或本机/内网 HTTP（localhost、10.x、172.16–31.x、192.168.x）模型服务地址');
  if (url.username || url.password || url.search || url.hash) throw new Error('模型服务地址不能包含账号信息、查询参数或片段');
  return value.trim().replace(/\/+$/, '');
}

function networkError(error) {
  if (proxyAvailable || error.name === 'AbortError' || !(error instanceof TypeError)) return error;
  let url;
  try { url = new URL(state.endpoint); } catch { /* 已在校验层处理 */ }
  if (url && url.protocol === 'http:') {
    return new Error('无法访问模型服务：浏览器可能拦截了 HTTPS 页面对 HTTP 内网地址的请求，可在浏览器地址栏站点设置中将“不安全内容”改为允许，或改用本机页面访问');
  }
  return new Error('无法访问模型服务：请确认 HTTPS 地址有效，且服务允许浏览器跨域（CORS）请求');
}

function directApiUrl(path) {
  const requestUrl = new URL(path, window.location.origin);
  const providerPath = providerPaths[requestUrl.pathname];
  if (!providerPath) throw new Error('未知的模型接口');
  const target = new URL(`${normalizedEndpoint(state.endpoint)}/${providerPath}`);
  if (requestUrl.pathname === '/api/video-status') {
    const taskId = requestUrl.searchParams.get('id') || '';
    if (!/^[A-Za-z0-9_-]+$/.test(taskId)) throw new Error('缺少有效的视频任务 ID');
    target.pathname = `${target.pathname.replace(/\/+$/, '')}/${encodeURIComponent(taskId)}`;
  }
  return target.href;
}

async function apiFetch(path, options = {}) {
  if (proxyAvailable) {
    const proxyHeaders = new Headers(options.headers || {});
    proxyHeaders.set('x-local-endpoint', state.endpoint);
    if (state.apiKey) proxyHeaders.set('x-local-api-key', state.apiKey);
    const response = await fetch(path, { ...options, headers: proxyHeaders });
    if (response.status !== 404 || response.headers.get('x-local-proxy')) return response;
    demoteToDirectMode();
  }
  const headers = new Headers(options.headers || {});
  if (state.apiKey) headers.set('Authorization', `Bearer ${state.apiKey}`);
  try {
    return await fetch(directApiUrl(path), { ...options, headers });
  } catch (error) {
    throw networkError(error);
  }
}

async function fetchModels({ silent = false, endpoint = state.endpoint, apiKey = state.apiKey, applyDefault = true } = {}) {
  if (!proxyAvailable && !endpoint.trim()) {
    setConnection('', '请配置 HTTPS 模型服务');
    if (!silent) toast('请先填写可公网访问的 HTTPS 模型服务地址', 'error');
    return [];
  }
  const button = $('#loadModels');
  button.disabled = true;
  setConnection('', '正在连接模型服务…');
  try {
    let headers = {};
    let url;
    if (proxyAvailable) {
      headers = { 'x-local-endpoint': endpoint };
      if (apiKey) headers['x-local-api-key'] = apiKey;
      url = `/api/models?endpoint=${encodeURIComponent(endpoint)}`;
    } else {
      if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
      url = `${normalizedEndpoint(endpoint)}/models`;
    }
    let response = await fetch(url, { headers });
    if (proxyAvailable && response.status === 404 && !response.headers.get('x-local-proxy')) {
      demoteToDirectMode();
      if (!endpoint.trim()) endpoint = state.endpoint;
      headers = apiKey ? { Authorization: `Bearer ${apiKey}` } : {};
      url = `${normalizedEndpoint(endpoint)}/models`;
      response = await fetch(url, { headers });
    }
    if (!response.ok) throw new Error(await responseError(response));
    const data = await response.json();
    const rawModels = data.data || data.models || [];
    state.models = rawModels.map((item) => typeof item === 'string' ? item : item.id || item.name).filter(Boolean);
    state.modelCapabilities = {};
    rawModels.forEach((item) => {
      const id = typeof item === 'string' ? null : item.id || item.name;
      const arch = item?.architecture;
      if (id && arch?.input_modalities) {
        state.modelCapabilities[id] = {
          input: Array.isArray(arch.input_modalities) ? arch.input_modalities : [],
          output: Array.isArray(arch.output_modalities) ? arch.output_modalities : []
        };
      }
    });
    $('#modelOptions').replaceChildren(...state.models.map((name) => {
      const option = document.createElement('option');
      option.value = name;
      return option;
    }));
    const list = $('#modelList');
    list.replaceChildren();
    list.hidden = state.models.length === 0;
    state.models.forEach((name) => {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'model-option';
      const label = document.createElement('span');
      label.textContent = name;
      option.append(label);
      const capsText = capabilitySummary(name);
      if (capsText) {
        const caps = document.createElement('span');
        caps.className = 'model-caps';
        caps.textContent = capsText;
        caps.title = capsText;
        option.append(caps);
      }
      const select = document.createElement('span');
      select.textContent = '使用此模型';
      option.append(select);
      option.addEventListener('click', () => {
        $('#modelInput').value = name;
        state.model = name;
        updateModelAliasInput();
        updateModelLabel();
        toast(`已选择 ${name}`);
      });
      list.append(option);
    });
    if (applyDefault && !state.model && state.models.length) {
      state.model = state.models[0];
      storage.set('localStudio.model', state.model);
      saveCurrentSession();
    }
    updateModelLabel();
    setConnection('online', `已连接 · ${state.models.length} 个模型`);
    if (!silent) toast(state.models.length ? `发现 ${state.models.length} 个模型` : '服务已连接，但未返回模型列表');
    return state.models;
  } catch (error) {
    setConnection('offline', '模型服务未连接');
    if (!silent) toast(networkError(error).message, 'error');
    return [];
  } finally {
    button.disabled = false;
  }
}

function openSettings() {
  $('#endpointInput').value = state.endpoint;
  $('#apiKeyInput').value = state.apiKey;
  $('#modelInput').value = state.model;
  updateModelAliasInput();
  settingsDialog.showModal();
}

$('#settingsButton').addEventListener('click', openSettings);
$('#modelChip').addEventListener('click', openSettings);
$('#connectionCard').addEventListener('click', openSettings);
$('#closeSettings').addEventListener('click', () => settingsDialog.close());
settingsDialog.addEventListener('click', (event) => {
  const rect = settingsDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) settingsDialog.close();
});
$('#modelInput').addEventListener('input', updateModelAliasInput);
$('#loadModels').addEventListener('click', () => fetchModels({ endpoint: $('#endpointInput').value.trim(), apiKey: $('#apiKeyInput').value, applyDefault: false }));
$('#settingsForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const endpoint = $('#endpointInput').value.trim();
  try { state.endpoint = normalizedEndpoint(endpoint); }
  catch (error) { toast(error.message, 'error'); return; }
  state.apiKey = $('#apiKeyInput').value.trim();
  state.model = $('#modelInput').value.trim();
  const alias = $('#modelAliasInput').value.trim();
  if (state.model && alias) state.modelAliases[state.model] = alias;
  else delete state.modelAliases[state.model];
  storage.set('localStudio.endpoint', state.endpoint);
  storage.set('localStudio.model', state.model);
  storage.set('localStudio.modelAliases', JSON.stringify(state.modelAliases));
  storage.setSession('localStudio.apiKey', state.apiKey);
  $('#sideEndpoint').textContent = endpointLabel(state.endpoint);
  saveCurrentSession();
  updateModelLabel();
  renderSessionList();
  settingsDialog.close();
  await fetchModels();
});

function switchView(view) {
  state.currentView = view;
  $$('.nav-item').forEach((node) => node.classList.toggle('active', node.dataset.view === view));
  $('#chatView').classList.toggle('active', view === 'chat');
  $('#mediaView').classList.toggle('active', view === 'media');
  $('#viewTitle').textContent = view === 'chat' ? '多模态对话' : '媒体工作台';
  $('#viewEyebrow').textContent = view === 'chat' ? 'MULTIMODAL CHAT' : 'MEDIA WORKBENCH';
}
$$('.nav-item').forEach((node) => node.addEventListener('click', () => switchView(node.dataset.view)));

function randomId() {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function createSession() {
  const now = Date.now();
  return {
    id: randomId(), title: '新对话', model: state.model,
    messages: [], attachments: [], draft: '', createdAt: now, updatedAt: now
  };
}

function renderConversation() {
  messages.replaceChildren();
  $('#welcome').hidden = state.messages.length > 0;
  state.messages.forEach((record) => renderMessage(record));
  prompt.value = currentSession()?.draft || '';
  autoResize();
  updateSendState();
  updateModelLabel();
  scrollToBottom();
}

function sessionGroupLabel(updatedAt) {
  const startOfDay = new Date().setHours(0, 0, 0, 0);
  if (updatedAt >= startOfDay) return '今天';
  if (updatedAt >= startOfDay - 6 * 86400000) return '7 天内';
  return '更早';
}

function renderSessionList() {
  const keyword = (state.sessionFilter || '').trim().toLowerCase();
  const all = [...state.sessions].sort((a, b) => b.updatedAt - a.updatedAt);
  const sessions = all.filter((session) => !keyword
    || session.title.toLowerCase().includes(keyword)
    || modelDisplayName(session.model).toLowerCase().includes(keyword));
  $('#sessionCount').textContent = String(all.length);
  $$('[data-session-list]').forEach((container) => {
    container.replaceChildren();
    if (!all.length) {
      const empty = document.createElement('p');
      empty.className = 'session-empty';
      empty.textContent = '还没有会话';
      container.append(empty);
      return;
    }
    if (!sessions.length) {
      const empty = document.createElement('p');
      empty.className = 'session-empty';
      empty.textContent = '没有匹配的会话';
      container.append(empty);
      return;
    }
    let lastGroup = '';
    sessions.forEach((session) => {
      const group = sessionGroupLabel(session.updatedAt);
      if (group !== lastGroup) {
        lastGroup = group;
        const label = document.createElement('div');
        label.className = 'session-group';
        label.textContent = group;
        container.append(label);
      }
      const item = document.createElement('div');
      item.className = `session-item${session.id === state.activeSessionId ? ' active' : ''}`;
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'session-open';
      open.title = session.title;
      const copy = document.createElement('span');
      copy.className = 'session-copy';
      const title = document.createElement('strong');
      title.textContent = session.title;
      const meta = document.createElement('small');
      meta.textContent = `${modelDisplayName(session.model)} · ${new Date(session.updatedAt).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}`;
      copy.append(title, meta);
      open.append(copy);
      open.addEventListener('click', () => switchSession(session.id));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'session-delete';
      remove.title = '删除会话';
      remove.setAttribute('aria-label', `删除会话：${session.title}`);
      remove.innerHTML = icon('trash');
      remove.addEventListener('click', () => deleteSession(session.id));
      item.append(open, remove);
      container.append(item);
    });
  });
}

function activateSession(session) {
  state.activeSessionId = session.id;
  state.model = session.model || storage.get('localStudio.model', '');
  state.messages = session.messages;
  state.attachments = session.attachments;
  storage.set('localStudio.activeSession', session.id);
  renderConversation();
  renderPendingAttachments();
  renderSessionList();
}

function startNewSession() {
  if (state.generating) {
    toast('请先停止当前回复，再新建会话', 'error');
    return;
  }
  saveCurrentSession();
  const active = currentSession();
  if (active && !active.messages.length && !active.draft && !active.attachments.length) {
    sessionsDialog.close();
    switchView('chat');
    prompt.focus();
    return;
  }
  const session = createSession();
  state.sessions.unshift(session);
  activateSession(session);
  persistSession(session);
  sessionsDialog.close();
  switchView('chat');
  prompt.focus();
}

function switchSession(id) {
  if (id === state.activeSessionId) {
    sessionsDialog.close();
    switchView('chat');
    return;
  }
  if (state.generating) {
    toast('请先停止当前回复，再切换会话', 'error');
    return;
  }
  saveCurrentSession();
  const session = state.sessions.find((item) => item.id === id);
  if (!session) return;
  activateSession(session);
  sessionsDialog.close();
  switchView('chat');
  prompt.focus();
}

async function deleteSession(id) {
  const session = state.sessions.find((item) => item.id === id);
  if (!session) return;
  if (state.generating && id === state.activeSessionId) {
    toast('请先停止当前回复，再删除会话', 'error');
    return;
  }
  if ((session.messages.length || session.draft || session.attachments.length) && !confirm(`删除会话“${session.title}”？此操作无法撤销。`)) return;
  if (sessionPersistence) {
    try { await sessionDatabase.remove(id); }
    catch {
      toast('无法删除本地会话记录，请稍后重试', 'error');
      return;
    }
  }
  state.sessions = state.sessions.filter((item) => item.id !== id);
  if (id === state.activeSessionId) {
    if (!state.sessions.length) {
      const replacement = createSession();
      state.sessions.push(replacement);
      persistSession(replacement);
    }
    activateSession(state.sessions[0]);
  } else {
    renderSessionList();
  }
}

async function restoreSessions() {
  try { state.sessions = await sessionDatabase.list(); }
  catch { sessionPersistence = false; }
  state.sessions = state.sessions.filter((session) => session && typeof session.id === 'string').map((session) => ({
    ...session, title: session.title || '新对话', messages: session.messages || [],
    attachments: session.attachments || [], draft: session.draft || '', updatedAt: session.updatedAt || session.createdAt || Date.now()
  }));
  let active = state.sessions.find((session) => session.id === state.activeSessionId) || state.sessions[0];
  if (!active) {
    active = createSession();
    state.sessions.push(active);
    persistSession(active);
  }
  activateSession(active);
  if (!sessionPersistence) toast('浏览器无法保存会话，本次内容仅保留在当前页面', 'error');
}

$('#newChat').addEventListener('click', startNewSession);
$('#newChatTop').addEventListener('click', startNewSession);
$('#newChatDialog').addEventListener('click', startNewSession);
$('#sessionsButton').addEventListener('click', () => {
  renderSessionList();
  sessionsDialog.showModal();
});
$('#closeSessions').addEventListener('click', () => sessionsDialog.close());
sessionsDialog.addEventListener('click', (event) => {
  const rect = sessionsDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) sessionsDialog.close();
});
window.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    startNewSession();
  }
});

$$('.suggestion').forEach((node) => node.addEventListener('click', () => {
  prompt.value = node.dataset.prompt;
  autoResize();
  updateSendState();
  scheduleSessionSave();
  prompt.focus();
}));

function autoResize() {
  prompt.style.height = 'auto';
  prompt.style.height = `${Math.min(prompt.scrollHeight, 140)}px`;
}
function updateSendState() {
  sendButton.disabled = state.generating || (!prompt.value.trim() && state.attachments.length === 0);
  sendButton.hidden = state.generating;
  stopButton.hidden = !state.generating;
}
prompt.addEventListener('input', () => { autoResize(); updateSendState(); scheduleSessionSave(); });
prompt.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    if (!state.generating) sendMessage();
  }
});
sendButton.addEventListener('click', sendMessage);
stopButton.addEventListener('click', () => state.abortController?.abort());

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function inlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
    .replace(/^### (.+)$/gm, '<strong>$1</strong>')
    .replace(/^## (.+)$/gm, '<strong>$1</strong>')
    .replace(/^# (.+)$/gm, '<strong>$1</strong>');
}
function renderMarkdown(value) {
  let html = '';
  let cursor = 0;
  for (const match of value.matchAll(/```[^\n]*\n?([\s\S]*?)```/g)) {
    html += inlineMarkdown(value.slice(cursor, match.index)).split(/\n{2,}/).filter(Boolean).map((part) => `<p>${part.replace(/\n/g, '<br>')}</p>`).join('');
    html += `<pre><code>${escapeHtml(match[1].trimEnd())}</code></pre>`;
    cursor = match.index + match[0].length;
  }
  html += inlineMarkdown(value.slice(cursor)).split(/\n{2,}/).filter(Boolean).map((part) => `<p>${part.replace(/\n/g, '<br>')}</p>`).join('');
  return html;
}

function attachmentElement(attachment) {
  const node = document.createElement('div');
  node.className = 'message-attachment';
  if (attachment.kind === 'image') {
    const image = document.createElement('img');
    image.src = attachment.dataUrl;
    image.alt = attachment.name;
    node.append(image);
  } else if (attachment.kind === 'video') {
    const video = document.createElement('video');
    video.src = attachment.dataUrl;
    video.controls = true;
    video.preload = 'metadata';
    node.append(video);
  } else {
    const audio = document.createElement('audio');
    audio.src = attachment.dataUrl;
    audio.controls = true;
    audio.preload = 'metadata';
    node.append(audio);
  }
  return node;
}

function renderToolCalls(container, calls) {
  container.replaceChildren();
  calls.forEach((call) => {
    const item = document.createElement('div');
    item.className = `tool-call${call.ok ? '' : ' failed'}`;
    const head = document.createElement('div');
    head.className = 'tool-call-head';
    head.innerHTML = `${icon(call.ok ? 'check' : 'alert')}<strong>${escapeHtml(call.label)}</strong>`;
    const args = document.createElement('pre');
    args.className = 'tool-call-args';
    args.textContent = Object.keys(call.args || {}).length ? JSON.stringify(call.args, null, 2) : '{}';
    const result = document.createElement('pre');
    result.className = 'tool-call-result';
    result.textContent = call.result || '（执行中…）';
    item.append(head, args, result);
    container.append(item);
  });
}

function renderMessage(record) {
  const node = document.createElement('article');
  node.className = `message ${record.role}`;
  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.innerHTML = icon(record.role === 'user' ? 'user' : 'bot');
  const main = document.createElement('div');
  main.className = 'message-main';
  const meta = document.createElement('div');
  meta.className = 'message-meta';
  const name = document.createElement('strong');
  if (record.role === 'assistant') node.dataset.model = record.model || state.model;
  name.textContent = record.role === 'user' ? '你' : modelDisplayName(record.model || state.model);
  const time = document.createElement('time');
  time.textContent = record.time;
  meta.append(name, time);
  let thinkingPanel;
  let thinkingBody;
  if (record.role === 'assistant' && record.reasoning !== undefined) {
    thinkingPanel = document.createElement('details');
    thinkingPanel.className = 'thinking-panel';
    thinkingPanel.hidden = !record.reasoning;
    thinkingPanel.open = !record.text;
    const thinkingSummary = document.createElement('summary');
    thinkingSummary.innerHTML = `${icon('spark')}<span>思考过程</span>`;
    thinkingBody = document.createElement('div');
    thinkingBody.className = 'thinking-content';
    thinkingBody.innerHTML = record.reasoning ? renderMarkdown(record.reasoning) : '<div class="typing" aria-label="模型正在思考"><i></i><i></i><i></i></div>';
    thinkingPanel.append(thinkingSummary, thinkingBody);
    main.append(thinkingPanel);
  }
  let toolPanel;
  let toolBody;
  let toolSummary;
  if (record.role === 'assistant') {
    toolPanel = document.createElement('details');
    toolPanel.className = 'tool-panel';
    toolPanel.hidden = !record.toolCalls?.length;
    toolSummary = document.createElement('summary');
    toolSummary.innerHTML = `${icon('cpu')}<span>MCP 工具调用${record.toolCalls?.length ? `（${record.toolCalls.length}）` : ''}</span>`;
    toolBody = document.createElement('div');
    toolBody.className = 'tool-calls';
    renderToolCalls(toolBody, record.toolCalls || []);
    toolPanel.append(toolSummary, toolBody);
    main.append(toolPanel);
  }
  const content = document.createElement('div');
  content.className = 'message-content';
  if (record.text) {
    content.innerHTML = record.role === 'assistant' ? renderMarkdown(record.text) : escapeHtml(record.text).replace(/\n/g, '<br>');
  } else {
    content.innerHTML = '<div class="typing" aria-label="模型正在生成"><i></i><i></i><i></i></div>';
  }
  main.append(meta, content);
  if (record.attachments?.length) {
    const attachments = document.createElement('div');
    attachments.className = 'message-attachments';
    record.attachments.forEach((attachment) => attachments.append(attachmentElement(attachment)));
    main.append(attachments);
  }
  if (record.role === 'assistant') {
    const actions = document.createElement('div');
    actions.className = 'message-actions';
    const copy = document.createElement('button');
    copy.className = 'message-action';
    copy.innerHTML = `${icon('copy')}复制`;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(record.text);
        toast('回复已复制');
      } catch { toast('无法访问剪贴板', 'error'); }
    });
    actions.append(copy);
    main.append(actions);
  }
  node.append(avatar, main);
  messages.append(node);
  return { node, content, thinkingPanel, thinkingBody, toolPanel, toolBody, toolSummary };
}

function scrollToBottom() {
  requestAnimationFrame(() => { $('#chatScroll').scrollTop = $('#chatScroll').scrollHeight; });
}

function fileExtension(file) {
  const extension = file.name.split('.').pop()?.toLowerCase();
  if (extension && extension !== file.name.toLowerCase()) return extension;
  return ({ 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'mp4', 'audio/wav': 'wav', 'audio/mpeg': 'mp3' })[file.type] || 'audio';
}
function contentParts(text, attachments) {
  const parts = [];
  if (text) parts.push({ type: 'text', text });
  for (const attachment of attachments) {
    if (attachment.kind === 'image') parts.push({ type: 'image_url', image_url: { url: attachment.dataUrl } });
    if (attachment.kind === 'audio') parts.push({ type: 'input_audio', input_audio: { data: attachment.base64, format: attachment.format } });
    if (attachment.kind === 'video') parts.push({ type: 'video_url', video_url: { url: attachment.dataUrl } });
  }
  return parts;
}

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(`无法读取 ${file.name}`));
    reader.readAsDataURL(file);
  });
}

async function addFiles(fileList) {
  const files = [...fileList];
  for (const file of files) {
    const kind = file.type.split('/')[0];
    if (!['image', 'audio', 'video'].includes(kind)) {
      toast(`${file.name} 不是支持的媒体文件`, 'error');
      continue;
    }
    if (file.size > 20 * 1024 * 1024) {
      toast(`${file.name} 超过 20 MB 限制`, 'error');
      continue;
    }
    const modalityLabel = { image: '图像', audio: '音频', video: '视频' };
    if (modelModality('input', kind) === false) {
      toast(`当前模型不支持${modalityLabel[kind]}输入，发送时可能失败`);
    }
    if (state.attachments.length >= 8) {
      toast('每条消息最多添加 8 个附件', 'error');
      break;
    }
    try {
      const dataUrl = await readFile(file);
      state.attachments.push({
        id: randomId(), name: file.name, kind, type: file.type, dataUrl,
        base64: dataUrl.slice(dataUrl.indexOf(',') + 1), format: fileExtension(file)
      });
    } catch (error) { toast(error.message, 'error'); }
  }
  renderPendingAttachments();
  updateSendState();
  scheduleSessionSave();
}

function renderPendingAttachments() {
  const list = $('#attachmentList');
  list.replaceChildren();
  list.hidden = state.attachments.length === 0;
  state.attachments.forEach((attachment) => {
    const node = document.createElement('div');
    node.className = 'attachment-preview';
    if (attachment.kind === 'image') {
      const image = document.createElement('img');
      image.src = attachment.dataUrl;
      image.alt = attachment.name;
      node.append(image);
    } else if (attachment.kind === 'video') {
      const video = document.createElement('video');
      video.src = attachment.dataUrl;
      video.muted = true;
      node.append(video);
    } else {
      const thumb = document.createElement('div');
      thumb.className = 'audio-thumb';
      thumb.innerHTML = icon('audio');
      node.append(thumb);
    }
    const name = document.createElement('span');
    name.className = 'attachment-name';
    name.textContent = attachment.name;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-attachment';
    remove.setAttribute('aria-label', `移除 ${attachment.name}`);
    remove.innerHTML = icon('close');
    remove.addEventListener('click', () => {
      state.attachments = state.attachments.filter((item) => item.id !== attachment.id);
      renderPendingAttachments();
      updateSendState();
      scheduleSessionSave();
    });
    node.append(name, remove);
    list.append(node);
  });
}

$$('#sessionSearch, #dialogSessionSearch').forEach((input) => {
  input.addEventListener('input', () => {
    state.sessionFilter = input.value;
    $$('#sessionSearch, #dialogSessionSearch').forEach((other) => {
      if (other !== input) other.value = input.value;
    });
    renderSessionList();
  });
});

$('#attachButton').addEventListener('click', () => $('#fileInput').click());
const effortSelect = $('#effortSelect');
effortSelect.value = ['off', 'low', 'medium', 'high'].includes(state.thinkingEffort) ? state.thinkingEffort : 'medium';
effortSelect.addEventListener('change', () => {
  state.thinkingEffort = effortSelect.value;
  storage.set('localStudio.thinkingEffort', state.thinkingEffort);
});

function updateMcpButton() {
  const button = $('#mcpButton');
  button.classList.toggle('active', state.mcpEnabled && state.mcpTools.length > 0);
  button.title = state.mcpTools.length
    ? `MCP 工具：${state.mcpTools.map((tool) => `${tool.server}/${tool.name}`).join('、')}`
    : 'MCP 工具管理';
}

function mcpToken(value) {
  return String(value || '').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 40) || 'srv';
}

const browserMcpClients = new Map();

function browserMcpClient(server) {
  let client = browserMcpClients.get(server.id);
  if (!client) {
    client = { id: server.id, session: null, nextId: 0, tools: [] };
    browserMcpClients.set(server.id, client);
  }
  return client;
}

function parseMcpResponse(server, response, id) {
  return response.text().then((raw) => {
    let message = null;
    if ((response.headers.get('content-type') || '').includes('text/event-stream')) {
      for (const line of raw.split(/\r?\n/)) {
        if (!line.startsWith('data:')) continue;
        const data = line.slice(5).trim();
        if (!data || data === '[DONE]') continue;
        try {
          const parsed = JSON.parse(data);
          if (parsed.id === id) message = parsed;
        } catch { /* skip */ }
      }
    } else {
      try { message = JSON.parse(raw); } catch { /* ignore */ }
    }
    if (!message) return null;
    if (message.error) throw new Error(message.error.message || JSON.stringify(message.error));
    return message.result;
  });
}

async function browserMcpRequest(server, method, params, timeoutMs = 20000) {
  const client = browserMcpClient(server);
  const id = ++client.nextId;
  const payload = JSON.stringify({ jsonrpc: '2.0', id, method, params });
  const configuredHeaders = Object.keys(server.headers || {}).length;
  // 简单请求：text/plain + 无自定义头，浏览器不发 CORS 预检；有会话或配置头时才走标准请求
  if (!client.session && !configuredHeaders) {
    try {
      const response = await fetch(server.url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain', Accept: 'application/json, text/event-stream' },
        body: payload,
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (response.ok) {
        const session = response.headers.get('mcp-session-id');
        if (session) client.session = session;
        return await parseMcpResponse(server, response, id);
      }
    } catch (error) {
      if (error.name === 'TimeoutError' || error.name === 'AbortError') throw error;
    }
  }
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    ...(server.headers || {})
  };
  if (client.session) headers['mcp-session-id'] = client.session;
  const response = await fetch(server.url, {
    method: 'POST',
    headers,
    body: payload,
    signal: AbortSignal.timeout(timeoutMs)
  });
  const session = response.headers.get('mcp-session-id');
  if (session) client.session = session;
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`${server.name} HTTP ${response.status}${text ? `：${text.slice(-300)}` : ''}`);
  }
  return await parseMcpResponse(server, response, id);
}

function flattenMcpContent(result) {
  const parts = Array.isArray(result?.content) ? result.content : [];
  return parts
    .map((part) => {
      if (part?.type === 'text') return part.text || '';
      if (part?.type === 'resource' && part.resource?.text) return part.resource.text;
      return part?.type ? `[${part.type} 内容]` : '';
    })
    .filter(Boolean)
    .join('\n');
}

async function connectBrowserMcp(server, { force = false } = {}) {
  const client = browserMcpClient(server);
  if (!force && client.connected) return client;
  await browserMcpRequest(server, 'initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'local-model-studio', version: '1.0.0' }
  });
  await browserMcpRequest(server, 'notifications/initialized', undefined).catch(() => null);
  const result = await browserMcpRequest(server, 'tools/list', {});
  client.tools = (Array.isArray(result?.tools) ? result.tools : []).filter((tool) => tool && typeof tool.name === 'string');
  client.connected = true;
  return client;
}

async function loadMcpTools({ silent = false, force = false } = {}) {
  const servers = [];
  const collected = [];
  if (proxyAvailable) {
    try {
      const response = await apiFetch('/api/mcp/tools');
      if (!response.ok) throw new Error(await responseError(response));
      const data = await response.json();
      (data.servers || []).forEach((server) => servers.push({ name: server.name, route: 'proxy', status: server.status, error: server.error || '' }));
      (data.tools || []).forEach((tool) => collected.push({
        server: tool.server, name: tool.name, description: tool.description || '',
        inputSchema: tool.inputSchema || { type: 'object', properties: {} }, route: 'proxy', serverRef: tool.server
      }));
    } catch (error) {
      if (!silent) toast(error.message, 'error');
    }
  }
  for (const server of state.mcpRemote) {
    const entry = { name: server.name, route: 'browser', status: '', error: '' };
    servers.push(entry);
    try {
      const client = await connectBrowserMcp(server, { force });
      entry.status = client.tools.length ? `已连接 · ${client.tools.length} 个工具` : '已连接 · 无工具';
      client.tools.forEach((tool) => collected.push({
        server: server.name, name: tool.name, description: tool.description || '',
        inputSchema: tool.inputSchema && typeof tool.inputSchema === 'object' ? tool.inputSchema : { type: 'object', properties: {} },
        route: 'browser', serverRef: server.id
      }));
    } catch (error) {
      entry.status = '错误';
      entry.error = error.message || String(error);
    }
  }
  const used = new Set();
  state.mcpRegistry = {};
  collected.forEach((tool) => {
    const base = `mcp_${mcpToken(tool.server)}_${mcpToken(tool.name)}`.slice(0, 64);
    let functionName = base;
    let suffix = 2;
    while (used.has(functionName)) functionName = `${base.slice(0, 60)}_${suffix++}`;
    used.add(functionName);
    tool.functionName = functionName;
    state.mcpRegistry[functionName] = { route: tool.route, server: tool.server, name: tool.name, serverRef: tool.serverRef };
  });
  state.mcpTools = collected;
  state.mcpStatus = servers;
  updateMcpButton();
  renderMcpDialog();
  return collected;
}

function persistMcpRemote() {
  storage.set('localStudio.mcpRemote', JSON.stringify(state.mcpRemote));
}

let editingMcpId = '';

function exitMcpEdit() {
  editingMcpId = '';
  $('#mcpName').value = '';
  $('#mcpUrl').value = '';
  $('#mcpHeaders').value = '';
  $('#mcpAddLabel').textContent = '添加远程服务器';
  $('#cancelMcpEdit').hidden = true;
}

function startMcpEdit(server) {
  editingMcpId = server.id;
  $('#mcpName').value = server.name;
  $('#mcpUrl').value = server.url;
  $('#mcpHeaders').value = Object.keys(server.headers || {}).length ? JSON.stringify(server.headers, null, 2) : '';
  $('#mcpAddLabel').textContent = '保存修改';
  $('#cancelMcpEdit').hidden = false;
  renderMcpDialog();
}

function mcpSchemaParams(schema) {
  const properties = schema && schema.properties && typeof schema.properties === 'object' ? Object.keys(schema.properties) : [];
  if (!properties.length) return '';
  const required = Array.isArray(schema.required) ? schema.required : [];
  return properties.map((name) => (required.includes(name) ? `${name}*` : name)).join('、');
}

function renderMcpTools() {
  const toolList = $('#mcpToolList');
  toolList.replaceChildren();
  if (!state.mcpTools.length) {
    const empty = document.createElement('p');
    empty.className = 'mcp-empty';
    empty.textContent = '尚无可用工具，添加服务器并刷新连接后这里会列出全部工具';
    toolList.append(empty);
    return;
  }
  state.mcpTools.forEach((tool) => {
    const item = document.createElement('div');
    item.className = 'mcp-tool';
    const head = document.createElement('div');
    head.className = 'mcp-tool-head';
    const name = document.createElement('strong');
    name.textContent = `${tool.server} / ${tool.name}`;
    const route = document.createElement('span');
    route.className = 'mcp-tool-route';
    route.textContent = tool.route === 'proxy' ? '本机代理' : '浏览器直连';
    head.append(name, route);
    item.append(head);
    if (tool.description) {
      const desc = document.createElement('small');
      desc.textContent = tool.description;
      item.append(desc);
    }
    const params = mcpSchemaParams(tool.inputSchema);
    if (params) {
      const paramsNode = document.createElement('small');
      paramsNode.className = 'mcp-tool-params';
      paramsNode.textContent = `参数：${params}`;
      item.append(paramsNode);
    }
    toolList.append(item);
  });
}

function renderMcpDialog() {
  const localSection = $('#localMcpSection');
  const localList = $('#localMcpList');
  const localServers = state.mcpStatus.filter((server) => server.route === 'proxy');
  localSection.hidden = !proxyAvailable;
  localList.hidden = !proxyAvailable;
  localList.replaceChildren();
  if (proxyAvailable) {
    if (!localServers.length) {
      const empty = document.createElement('p');
      empty.className = 'mcp-empty';
      empty.textContent = 'mcp.json 中没有启用的本地服务器';
      localList.append(empty);
    }
    localServers.forEach((server) => {
      const item = document.createElement('div');
      item.className = `mcp-server${server.error ? ' failed' : ''}`;
      const head = document.createElement('div');
      head.className = 'mcp-server-head';
      const name = document.createElement('strong');
      name.textContent = server.name;
      const status = document.createElement('span');
      status.className = 'mcp-server-status';
      status.textContent = server.status;
      head.append(name, status);
      item.append(head);
      if (server.error) {
        const error = document.createElement('small');
        error.textContent = server.error;
        item.append(error);
      }
      localList.append(item);
    });
  }

  const remoteList = $('#remoteMcpList');
  remoteList.replaceChildren();
  if (editingMcpId && !state.mcpRemote.some((server) => server.id === editingMcpId)) exitMcpEdit();
  if (!state.mcpRemote.length) {
    const empty = document.createElement('p');
    empty.className = 'mcp-empty';
    empty.textContent = '还没有远程服务器，添加一个 MCP 地址即可';
    remoteList.append(empty);
  }
  state.mcpRemote.forEach((server) => {
    const status = state.mcpStatus.find((entry) => entry.route === 'browser' && entry.name === server.name);
    const item = document.createElement('div');
    item.className = `mcp-server${status?.error ? ' failed' : ''}${server.id === editingMcpId ? ' editing' : ''}`;
    const head = document.createElement('div');
    head.className = 'mcp-server-head';
    const name = document.createElement('strong');
    name.textContent = server.name;
    const stateNode = document.createElement('span');
    stateNode.className = 'mcp-server-status';
    stateNode.textContent = server.id === editingMcpId ? '编辑中' : status?.status || '未刷新';
    head.append(name, stateNode);
    const url = document.createElement('small');
    url.textContent = server.url;
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'mcp-edit';
    edit.textContent = '编辑';
    edit.addEventListener('click', () => startMcpEdit(server));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'mcp-remove';
    remove.textContent = '删除';
    remove.addEventListener('click', () => {
      if (editingMcpId === server.id) exitMcpEdit();
      browserMcpClients.delete(server.id);
      state.mcpRemote = state.mcpRemote.filter((entry) => entry.id !== server.id);
      persistMcpRemote();
      loadMcpTools({ silent: true });
    });
    item.append(head, url, edit, remove);
    remoteList.append(item);
  });

  renderMcpTools();

  const summary = state.mcpStatus.some((server) => server.status === '错误')
    ? '部分服务器连接失败'
    : `${state.mcpTools.length} 个工具可用`;
  $('#mcpDialogStatusText').textContent = summary;
}

function openMcpDialog() {
  exitMcpEdit();
  $('#mcpEnable').checked = state.mcpEnabled;
  renderMcpDialog();
  loadMcpTools({ silent: true });
  mcpDialog.showModal();
}

mcpDialog.addEventListener('click', (event) => {
  const rect = mcpDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) mcpDialog.close();
});
$('#mcpButton').addEventListener('click', openMcpDialog);
$('#closeMcp').addEventListener('click', () => mcpDialog.close());
$('#mcpEnable').addEventListener('change', (event) => {
  state.mcpEnabled = event.target.checked;
  storage.set('localStudio.mcpEnabled', state.mcpEnabled ? '1' : '');
  if (state.mcpEnabled && !state.mcpTools.length) loadMcpTools();
  toast(state.mcpEnabled ? `已启用 MCP 工具（${state.mcpTools.length} 个）` : '已停用 MCP 工具');
  updateMcpButton();
});
$('#refreshMcp').addEventListener('click', async () => {
  $('#mcpDialogStatusText').textContent = '正在连接…';
  const tools = await loadMcpTools({ silent: true, force: true });
  toast(tools.length ? `发现 ${tools.length} 个工具` : '没有可用工具', tools.length ? 'success' : 'error');
});
$('#addMcpServer').addEventListener('click', async () => {
  const name = $('#mcpName').value.trim();
  const url = $('#mcpUrl').value.trim();
  let headers = {};
  const rawHeaders = $('#mcpHeaders').value.trim();
  if (rawHeaders) {
    try { headers = JSON.parse(rawHeaders); }
    catch { toast('请求头不是有效的 JSON', 'error'); return; }
    if (typeof headers !== 'object' || headers === null || Array.isArray(headers)) {
      toast('请求头必须是 JSON 对象', 'error');
      return;
    }
  }
  if (!name || !url) { toast('请填写名称和地址', 'error'); return; }
  let parsedUrl;
  try { parsedUrl = new URL(url); } catch { toast('地址不是有效的 URL', 'error'); return; }
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) { toast('仅支持 http/https 地址', 'error'); return; }
  if (state.mcpRemote.some((server) => server.name === name && server.id !== editingMcpId)) { toast('已存在同名服务器', 'error'); return; }

  const button = $('#addMcpServer');
  const probe = { id: editingMcpId || randomId(), name, url, headers };
  button.disabled = true;
  $('#mcpAddLabel').textContent = '连接中…';
  try {
    const client = await connectBrowserMcp(probe, { force: true });
    if (editingMcpId) {
      const existing = state.mcpRemote.find((server) => server.id === editingMcpId);
      if (!existing) { exitMcpEdit(); return; }
      existing.name = name;
      existing.url = url;
      existing.headers = headers;
      persistMcpRemote();
      exitMcpEdit();
      renderMcpDialog();
      loadMcpTools({ silent: true }).then((tools) => toast(tools.length ? `已保存修改，发现 ${tools.length} 个工具` : `已保存修改，${name} 连接成功但暂无工具`, 'success'));
    } else {
      state.mcpRemote.push(probe);
      persistMcpRemote();
      exitMcpEdit();
      loadMcpTools({ silent: true }).then((tools) => toast(tools.length ? `已添加，发现 ${tools.length} 个工具` : `已添加，${name} 连接成功但暂无工具`, 'success'));
    }
  } catch (error) {
    browserMcpClients.delete(probe.id);
    toast(`连接失败，未保存：${error.message}`, 'error');
  } finally {
    button.disabled = false;
    $('#mcpAddLabel').textContent = editingMcpId ? '保存修改' : '添加远程服务器';
  }
});
$('#cancelMcpEdit').addEventListener('click', () => {
  exitMcpEdit();
  renderMcpDialog();
});
$('#fileInput').addEventListener('change', (event) => {
  addFiles(event.target.files);
  event.target.value = '';
});
prompt.addEventListener('paste', (event) => {
  const files = [...(event.clipboardData?.files || [])];
  if (files.length) { event.preventDefault(); addFiles(files); }
});
const composer = $('#composer');
composer.addEventListener('dragover', (event) => { event.preventDefault(); composer.classList.add('dragging'); });
composer.addEventListener('dragleave', () => composer.classList.remove('dragging'));
composer.addEventListener('drop', (event) => {
  event.preventDefault();
  composer.classList.remove('dragging');
  addFiles(event.dataTransfer.files);
});

function thinkingEffortParams(effort) {
  if (effort === 'off') return { chat_template_kwargs: { enable_thinking: false } };
  if (['low', 'medium', 'high'].includes(effort)) return { reasoning_effort: effort };
  return {};
}

function reasoningText(value) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    return value.map((item) => reasoningText(typeof item === 'string' ? item : item?.text ?? item?.content ?? item?.thinking)).filter(Boolean).join('\n\n');
  }
  if (typeof value === 'object') return reasoningText(value.text ?? value.content ?? value.thinking ?? value.reasoning);
  return '';
}

function splitThinking(value) {
  if (typeof value !== 'string') return { reasoning: '', content: '' };
  const closedPattern = /<think(?:ing)?>([\s\S]*?)<\/think(?:ing)?>/gi;
  const matches = [...value.matchAll(closedPattern)];
  let reasoning = matches.map((match) => match[1].trim()).filter(Boolean).join('\n\n');
  let content = value.replace(closedPattern, '');
  const openMatch = /<think(?:ing)?>([\s\S]*)$/i.exec(content);
  if (openMatch) {
    reasoning = [reasoning, openMatch[1].trim()].filter(Boolean).join('\n\n');
    content = content.slice(0, openMatch.index);
  }
  return { reasoning, content: content.trim() };
}

async function consumeStream(response, onDelta) {
  if (!response.body) throw new Error('模型服务未返回可读取的数据流');
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split(/\r?\n\r?\n/);
    buffer = events.pop() || '';
    for (const event of events) {
      const data = event.split(/\r?\n/).filter((line) => line.startsWith('data:')).map((line) => line.slice(5).trimStart()).join('\n');
      if (!data || data === '[DONE]') continue;
      let payload;
      try { payload = JSON.parse(data); } catch { continue; }
      if (payload.error) throw new Error(payload.error.message || payload.error);
      const choice = payload.choices?.[0];
      const chunk = choice?.delta ?? choice?.message ?? {};
      const reasoning = reasoningText(chunk.reasoning_content ?? chunk.reasoning ?? chunk.thinking);
      if (reasoning) onDelta(reasoning, 'reasoning');
      const delta = chunk.content ?? '';
      if (delta) onDelta(typeof delta === 'string' ? delta : JSON.stringify(delta), 'content');
    }
  }
  if (buffer.trim()) {
    const data = buffer.split(/\r?\n/).filter((line) => line.startsWith('data:')).map((line) => line.slice(5).trimStart()).join('\n');
    if (data && data !== '[DONE]') {
      try {
        const payload = JSON.parse(data);
        const choice = payload.choices?.[0];
        const chunk = choice?.delta ?? choice?.message ?? {};
        const reasoning = reasoningText(chunk.reasoning_content ?? chunk.reasoning ?? chunk.thinking);
        if (reasoning) onDelta(reasoning, 'reasoning');
        const delta = chunk.content;
        if (delta) onDelta(typeof delta === 'string' ? delta : JSON.stringify(delta), 'content');
      } catch { /* ignore a final partial event */ }
    }
  }
}

async function sendMessage() {
  await sessionsRestored;
  const text = prompt.value.trim();
  if (state.generating || (!text && !state.attachments.length)) return;
  if (!state.model) {
    toast('请先连接服务并选择模型');
    openSettings();
    return;
  }
  const attachments = [...state.attachments];
  const content = contentParts(text, attachments);
  const now = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  const userRecord = { role: 'user', text, attachments, content, time: now };
  state.messages.push(userRecord);
  let session = currentSession();
  if (!session) {
    session = createSession();
    state.sessions.unshift(session);
    state.activeSessionId = session.id;
  }
  session.model = state.model;
  if (session.title === '新对话') {
    session.title = text
      ? text.replace(/\s+/g, ' ').slice(0, 32)
      : `${attachments[0].kind === 'image' ? '图片' : attachments[0].kind === 'audio' ? '音频' : '视频'} · ${attachments[0].name}`.slice(0, 32);
  }
  renderMessage(userRecord);
  $('#welcome').hidden = true;
  prompt.value = '';
  state.attachments = [];
  renderPendingAttachments();
  autoResize();
  state.generating = true;
  state.abortController = new AbortController();
  updateSendState();
  scrollToBottom();

  const assistantRecord = { role: 'assistant', model: state.model, text: '', reasoning: '', attachments: [], time: now };
  state.messages.push(assistantRecord);
  const rendered = renderMessage(assistantRecord);
  try {
    const effortParams = thinkingEffortParams(state.thinkingEffort);
    const buildBody = (withEffort) => JSON.stringify({
      model: state.model,
      messages: state.messages.slice(0, -1).map((item) => ({
        role: item.role,
        content: item.content ?? (item.role === 'user' ? contentParts(item.text, item.attachments || []) : item.text || '')
      })),
      stream: true,
      ...(withEffort ? effortParams : {})
    });
    const useTools = state.mcpEnabled && state.mcpTools.length > 0;
    if (useTools) {
      const toolCalls = [];
      const syncToolPanel = () => {
        rendered.toolPanel.hidden = !toolCalls.length;
        const label = rendered.toolSummary.querySelector('span');
        if (label) label.textContent = `MCP 工具调用（${toolCalls.length}）`;
        renderToolCalls(rendered.toolBody, toolCalls);
        scrollToBottom();
      };
      const loopMessages = state.messages.slice(0, -1).map((item) => ({
        role: item.role,
        content: item.content ?? (item.role === 'user' ? contentParts(item.text, item.attachments || []) : item.text || '')
      }));
      const toolsParam = {
        tools: state.mcpTools.map((tool) => ({
          type: 'function',
          function: { name: tool.functionName, description: tool.description || '', parameters: tool.inputSchema || { type: 'object', properties: {} } }
        })),
        tool_choice: 'auto'
      };
      const sendLoopRequest = (withEffort) => apiFetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: state.model, messages: loopMessages, stream: false, ...(withEffort ? effortParams : {}), ...toolsParam }),
        signal: state.abortController.signal
      });
      let response = await sendLoopRequest(true);
      if (!response.ok && response.status === 400 && Object.keys(effortParams).length) response = await sendLoopRequest(false);
      if (!response.ok) throw new Error(await responseError(response));
      let data = await response.json();
      let message = data.choices?.[0]?.message ?? {};
      let round = 0;
      while (round < 8 && Array.isArray(message.tool_calls) && message.tool_calls.length) {
        round += 1;
        const reasoning = reasoningText(message.reasoning_content ?? message.reasoning ?? message.thinking);
        if (reasoning) assistantRecord.reasoning = [assistantRecord.reasoning, reasoning].filter(Boolean).join('\n\n');
        loopMessages.push({ role: 'assistant', content: message.content || '', tool_calls: message.tool_calls });
        for (const call of message.tool_calls) {
          let args = {};
          try { args = typeof call.function?.arguments === 'string' ? JSON.parse(call.function.arguments || '{}') : (call.function?.arguments || {}); }
          catch { args = { arguments: call.function?.arguments }; }
          const registered = state.mcpRegistry[call.function?.name];
          const record = { label: registered ? `${registered.server} / ${registered.name}` : (call.function?.name || '未知工具'), args, result: '', ok: false };
          toolCalls.push(record);
          syncToolPanel();
          if (!registered) {
            record.result = '页面没有注册这个工具，请打开 MCP 工具管理刷新列表';
          } else if (registered.route === 'browser') {
            try {
              const server = state.mcpRemote.find((entry) => entry.id === registered.serverRef);
              if (!server) throw new Error('该远程服务器已被删除');
              const result = await browserMcpRequest(server, 'tools/call', { name: registered.name, arguments: args }, 180000);
              record.ok = !result?.isError;
              record.result = flattenMcpContent(result) || (result?.isError ? '工具执行失败' : '（工具没有文本返回）');
            } catch (error) {
              record.result = `调用失败：${error.message}`;
            }
          } else {
            try {
              const callResponse = await apiFetch('/api/mcp/call', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ server: registered.server, tool: registered.name, arguments: args })
              });
              const payload = await callResponse.json().catch(() => ({}));
              if (!callResponse.ok) record.result = payload.error || `调用失败（HTTP ${callResponse.status}）`;
              else {
                record.ok = payload.ok !== false;
                record.result = payload.text || (payload.ok === false ? '工具执行失败' : '（工具没有文本返回）');
              }
            } catch (error) {
              record.result = `调用失败：${error.message}`;
            }
          }
          loopMessages.push({ role: 'tool', tool_call_id: call.id || `call_${toolCalls.length}`, content: record.result });
          syncToolPanel();
        }
        response = await sendLoopRequest(true);
        if (!response.ok && response.status === 400 && Object.keys(effortParams).length) response = await sendLoopRequest(false);
        if (!response.ok) throw new Error(await responseError(response));
        data = await response.json();
        message = data.choices?.[0]?.message ?? {};
      }
      const finalReasoning = reasoningText(message.reasoning_content ?? message.reasoning ?? message.thinking);
      if (finalReasoning) assistantRecord.reasoning = [assistantRecord.reasoning, finalReasoning].filter(Boolean).join('\n\n');
      assistantRecord.text = typeof message.content === 'string' ? message.content : '';
      if (assistantRecord.reasoning) {
        rendered.thinkingPanel.hidden = false;
        rendered.thinkingBody.innerHTML = renderMarkdown(assistantRecord.reasoning);
        rendered.thinkingPanel.open = !assistantRecord.text;
      }
      rendered.content.innerHTML = assistantRecord.text ? renderMarkdown(assistantRecord.text) : '<div class="typing" aria-label="模型正在生成"><i></i><i></i><i></i></div>';
      scrollToBottom();
    } else {
    let response = await apiFetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: buildBody(true),
      signal: state.abortController.signal
    });
    if (!response.ok && response.status === 400 && Object.keys(effortParams).length) {
      response = await apiFetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: buildBody(false),
        signal: state.abortController.signal
      });
    }
    if (!response.ok) throw new Error(await responseError(response));
    if (response.headers.get('content-type')?.includes('text/event-stream')) {
      let streamedContent = '';
      let streamedReasoning = '';
      await consumeStream(response, (delta, kind = 'content') => {
        if (kind === 'reasoning') {
          streamedReasoning += delta;
        } else {
          streamedContent += delta;
        }
        const parsed = splitThinking(streamedContent);
        assistantRecord.text = parsed.content;
        assistantRecord.reasoning = [streamedReasoning, parsed.reasoning].filter(Boolean).join('\n\n');
        if (assistantRecord.reasoning) {
          rendered.thinkingPanel.hidden = false;
          rendered.thinkingBody.innerHTML = renderMarkdown(assistantRecord.reasoning);
          rendered.thinkingPanel.open = !assistantRecord.text;
        }
        rendered.content.innerHTML = assistantRecord.text ? renderMarkdown(assistantRecord.text) : '<div class="typing" aria-label="模型正在生成"><i></i><i></i><i></i></div>';
        scrollToBottom();
      });
    } else {
      const data = await response.json();
      const message = data.choices?.[0]?.message ?? data.message ?? {};
      const structuredReasoning = reasoningText(message.reasoning_content ?? message.reasoning ?? message.thinking ?? data.reasoning_content ?? data.reasoning);
      const parsed = splitThinking(message.content || data.response || '');
      assistantRecord.text = parsed.content;
      assistantRecord.reasoning = [structuredReasoning, parsed.reasoning].filter(Boolean).join('\n\n');
      if (assistantRecord.reasoning) {
        rendered.thinkingPanel.hidden = false;
        rendered.thinkingBody.innerHTML = renderMarkdown(assistantRecord.reasoning);
        rendered.thinkingPanel.open = !assistantRecord.text;
      }
      rendered.content.innerHTML = assistantRecord.text ? renderMarkdown(assistantRecord.text) : '<p>模型没有返回文本内容。</p>';
    }
    if (!assistantRecord.text) {
      rendered.content.innerHTML = assistantRecord.reasoning
        ? '<p>模型只返回了思考过程。</p>'
        : '<p>模型没有返回文本内容。</p>';
    }
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      assistantRecord.text += assistantRecord.text ? '\n\n_（已停止生成）_' : '_（已停止生成）_';
      rendered.content.innerHTML = renderMarkdown(assistantRecord.text);
    } else {
      rendered.content.innerHTML = `<p>请求失败：${escapeHtml(error.message)}</p>`;
      toast(error.message, 'error');
    }
  } finally {
    state.generating = false;
    state.abortController = null;
    saveCurrentSession();
    renderSessionList();
    updateSendState();
    scrollToBottom();
    prompt.focus();
  }
}

function recordingTime() {
  const total = Math.floor((Date.now() - state.recordStartedAt) / 1000);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
function cleanupRecording() {
  clearInterval(state.recordTimer);
  state.recordStream?.getTracks().forEach((track) => track.stop());
  state.recorder = null;
  state.recordStream = null;
  state.recordTimer = null;
  $('#recordingBar').hidden = true;
  $('#recordButton').classList.remove('recording');
}
async function toggleRecording() {
  if (state.recorder?.state === 'recording') {
    state.discardRecording = false;
    state.recorder.stop();
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    toast('当前浏览器不支持录音，请使用最新版 Chrome、Edge 或 Safari', 'error');
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mimeType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find((type) => MediaRecorder.isTypeSupported(type)) || '';
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    state.recordStream = stream;
    state.recorder = recorder;
    state.recordChunks = [];
    state.discardRecording = false;
    recorder.ondataavailable = (event) => { if (event.data.size) state.recordChunks.push(event.data); };
    recorder.onstop = () => {
      const discard = state.discardRecording;
      const chunks = state.recordChunks;
      cleanupRecording();
      if (!discard && chunks.length) {
        const type = recorder.mimeType || 'audio/webm';
        const extension = ({ 'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/ogg': 'ogg' })[type] || 'webm';
        addFiles([new File(chunks, `录音-${Date.now()}.${extension}`, { type })]);
      }
    };
    recorder.start(250);
    state.recordStartedAt = Date.now();
    $('#recordingTime').textContent = '00:00';
    $('#recordingBar').hidden = false;
    $('#recordButton').classList.add('recording');
    state.recordTimer = setInterval(() => { $('#recordingTime').textContent = recordingTime(); }, 250);
  } catch (error) {
    cleanupRecording();
    toast(error.name === 'NotAllowedError' ? '麦克风权限未开启' : error.message, 'error');
  }
}
$('#recordButton').addEventListener('click', toggleRecording);
$('#cancelRecording').addEventListener('click', () => {
  state.discardRecording = true;
  state.recorder?.stop();
});

$$('.media-tab').forEach((tab) => tab.addEventListener('click', () => {
  $$('.media-tab').forEach((node) => node.classList.toggle('active', node === tab));
  $$('.media-panel').forEach((panel) => {
    const active = panel.id === `${tab.dataset.media}Panel`;
    panel.classList.toggle('active', active);
    panel.hidden = !active;
  });
}));

function loadingResult(container, text) {
  const loading = document.createElement('div');
  loading.className = 'loading-result';
  loading.innerHTML = '<div class="spinner"></div>';
  const label = document.createElement('span');
  label.textContent = text;
  loading.append(label);
  container.replaceChildren(loading);
}
function emptyResult(container, iconName, title, text) {
  const empty = document.createElement('div');
  empty.className = 'empty-result';
  empty.innerHTML = `<div class="empty-result-icon">${icon(iconName)}</div><h3></h3><p></p>`;
  $('h3', empty).textContent = title;
  $('p', empty).textContent = text;
  container.replaceChildren(empty);
}
function errorResult(container, message) {
  const empty = document.createElement('div');
  empty.className = 'empty-result';
  empty.innerHTML = `<div class="empty-result-icon">${icon('alert')}</div><h3>生成失败</h3><p></p>`;
  $('p', empty).textContent = message;
  container.replaceChildren(empty);
}
function downloadLink(url, name, label = '下载文件') {
  const link = document.createElement('a');
  link.className = 'download-link';
  link.href = url;
  link.download = name;
  link.innerHTML = `${icon('download')}${escapeHtml(label)}`;
  return link;
}
async function withGeneration(button, result, loadingText, task) {
  button.disabled = true;
  loadingResult(result, loadingText);
  try { await task(); } catch (error) {
    errorResult(result, error.message);
    toast(error.message, 'error');
  } finally { button.disabled = false; }
}

$('#speed').addEventListener('input', (event) => { $('#speedOutput').textContent = `${Number(event.target.value).toFixed(1)}×`; });

$('#imageForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const button = $('button[type="submit"]', event.currentTarget);
  withGeneration(button, $('#imageResult'), proxyAvailable ? '正在本地生成图像…' : '正在生成图像…', async () => {
    const model = $('#imageModel').value.trim() || state.model;
    if (!model) throw new Error('请填写图像模型名称');
    const response = await apiFetch('/api/image', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, prompt: $('#imagePrompt').value.trim(), size: $('#imageSize').value, n: 1 })
    });
    if (!response.ok) throw new Error(await responseError(response));
    const data = await response.json();
    const item = data.data?.[0] || {};
    const url = item.url || item.output_url || (item.b64_json ? `data:image/png;base64,${item.b64_json}` : '');
    if (!url) throw new Error('接口未返回图像 URL 或 Base64 数据');
    const content = document.createElement('div');
    content.className = 'result-content';
    const image = document.createElement('img');
    image.className = 'generated-image';
    image.src = url;
    image.alt = $('#imagePrompt').value.trim();
    const meta = document.createElement('div');
    meta.className = 'result-meta';
    const caption = document.createElement('span');
    caption.textContent = `${$('#imageSize').value} · ${proxyAvailable ? '本地生成' : '已生成'}`;
    meta.append(caption, downloadLink(url, `local-image-${Date.now()}.png`, '下载图像'));
    content.append(image, meta);
    $('#imageResult').replaceChildren(content);
  });
});

$('#speechForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const button = $('button[type="submit"]', event.currentTarget);
  withGeneration(button, $('#speechResult'), '正在合成语音…', async () => {
    const model = $('#speechModel').value.trim() || state.model;
    if (!model) throw new Error('请填写语音模型名称');
    const response = await apiFetch('/api/speech', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, input: $('#speechText').value.trim(), voice: $('#voice').value, response_format: 'mp3', speed: Number($('#speed').value) })
    });
    if (!response.ok) throw new Error(await responseError(response));
    const blob = await response.blob();
    if (!blob.size) throw new Error('语音接口返回了空文件');
    const url = URL.createObjectURL(blob);
    const content = document.createElement('div');
    content.className = 'result-content';
    const audio = document.createElement('audio');
    audio.className = 'generated-audio';
    audio.src = url;
    audio.controls = true;
    audio.autoplay = true;
    const meta = document.createElement('div');
    meta.className = 'result-meta';
    const caption = document.createElement('span');
    caption.textContent = `${$('#voice').value} · MP3`;
    meta.append(caption, downloadLink(url, `local-speech-${Date.now()}.mp3`, '下载音频'));
    content.append(audio, meta);
    $('#speechResult').replaceChildren(content);
  });
});

$('#transcribeFile').addEventListener('change', (event) => {
  $('#transcribeFileName').textContent = event.target.files[0]?.name || '选择或拖入一个音频文件';
});
const transcribeDrop = $('#transcribeDrop');
transcribeDrop.addEventListener('dragover', (event) => { event.preventDefault(); transcribeDrop.classList.add('dragging'); });
transcribeDrop.addEventListener('dragleave', () => transcribeDrop.classList.remove('dragging'));
transcribeDrop.addEventListener('drop', (event) => {
  event.preventDefault();
  transcribeDrop.classList.remove('dragging');
  const transfer = new DataTransfer();
  if (event.dataTransfer.files[0]) transfer.items.add(event.dataTransfer.files[0]);
  $('#transcribeFile').files = transfer.files;
  $('#transcribeFileName').textContent = transfer.files[0]?.name || '选择或拖入一个音频文件';
});
$('#transcribeForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!state.model && !$('#transcribeModel').value.trim()) { toast('请选择默认模型或填写转写模型'); return; }
  const file = $('#transcribeFile').files[0];
  if (!file) return;
  if (file.size > 100 * 1024 * 1024) { toast('音频文件超过 100 MB 限制', 'error'); return; }
  const button = $('button[type="submit"]', event.currentTarget);
  button.disabled = true;
  button.innerHTML = `${icon('refresh')}正在转写…`;
  const result = $('#transcriptResult');
  result.hidden = false;
  result.innerHTML = '<div class="loading-result"><div class="spinner"></div><span>正在识别音频内容…</span></div>';
  try {
    const form = new FormData();
    form.append('model', $('#transcribeModel').value.trim() || state.model);
    form.append('file', file);
    const response = await apiFetch('/api/transcribe', { method: 'POST', body: form });
    if (!response.ok) throw new Error(await responseError(response));
    const data = await response.json();
    const text = data.text || data.result || '';
    if (!text) throw new Error('转写接口未返回文本');
    result.innerHTML = '<h3>转写结果</h3><pre></pre>';
    $('pre', result).textContent = text;
  } catch (error) {
    result.innerHTML = '<h3>转写失败</h3><pre></pre>';
    $('pre', result).textContent = error.message;
    toast(error.message, 'error');
  } finally {
    button.disabled = false;
    button.innerHTML = `${icon('text')}开始转写`;
  }
});

function videoUrlFrom(data) {
  const candidates = [data.url, data.output_url, data.output?.url, data.video?.url, data.data?.[0]?.url];
  const url = candidates.find((value) => typeof value === 'string' && value);
  if (url) return url.startsWith('data:') || /^https?:\/\//.test(url) ? url : new URL(url, state.endpoint).href;
  const base64 = data.b64_json || data.data?.[0]?.b64_json || data.output?.b64_json;
  return base64 ? `data:video/mp4;base64,${base64}` : '';
}
function showVideo(url, note = '视频已生成') {
  const content = document.createElement('div');
  content.className = 'result-content';
  const video = document.createElement('video');
  video.className = 'generated-video';
  video.src = url;
  video.controls = true;
  video.preload = 'metadata';
  const meta = document.createElement('div');
  meta.className = 'result-meta';
  const caption = document.createElement('span');
  caption.textContent = note;
  meta.append(caption, downloadLink(url, `local-video-${Date.now()}.mp4`, '下载视频'));
  content.append(video, meta);
  $('#videoResult').replaceChildren(content);
}
async function waitForVideo(taskId, signal) {
  for (let attempt = 0; attempt < 120; attempt++) {
    const response = await apiFetch(`/api/video-status?endpoint=${encodeURIComponent(state.endpoint)}&id=${encodeURIComponent(taskId)}`, { signal });
    if (!response.ok) throw new Error(await responseError(response));
    const data = await response.json();
    const status = String(data.status || '').toLowerCase();
    if (['failed', 'cancelled', 'canceled', 'error'].includes(status)) throw new Error(data.error?.message || data.error || '视频生成任务失败');
    const url = videoUrlFrom(data);
    if (url) return { url, data };
    if (['completed', 'succeeded', 'success', 'ready'].includes(status)) throw new Error('任务已完成，但响应中没有视频地址');
    loadingResult($('#videoResult'), `视频生成中 · ${data.status || '处理中'} · ${Math.floor((attempt + 1) * 5 / 60)} 分钟`);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, 5000);
      signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new DOMException('Aborted', 'AbortError')); }, { once: true });
    });
  }
  throw new Error(`等待超时，任务 ID：${taskId}`);
}

$('#videoForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const button = $('button[type="submit"]', event.currentTarget);
  withGeneration(button, $('#videoResult'), '正在提交视频生成任务…', async () => {
    const model = $('#videoModel').value.trim() || state.model;
    if (!model) throw new Error('请填写视频模型名称');
    const response = await apiFetch('/api/video', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, prompt: $('#videoPrompt').value.trim() })
    });
    if (!response.ok) throw new Error(await responseError(response));
    if ($('#videoMode').value === 'binary' || response.headers.get('content-type')?.startsWith('video/')) {
      const blob = await response.blob();
      if (!blob.size) throw new Error('视频接口返回了空文件');
      showVideo(URL.createObjectURL(blob), proxyAvailable ? '本地视频生成完成' : '视频生成完成');
      return;
    }
    const data = await response.json();
    let url = videoUrlFrom(data);
    if (!url && data.id) {
      const completed = await waitForVideo(data.id);
      url = completed.url;
    }
    if (url) showVideo(url, '视频已生成');
    else {
      const content = document.createElement('div');
      content.className = 'empty-result';
      content.innerHTML = '<h3>任务已提交</h3><p></p>';
      $('p', content).textContent = `接口返回了任务信息，但没有可直接播放的视频地址。任务 ID：${data.id || '未提供'}`;
      $('#videoResult').replaceChildren(content);
    }
  });
});

configureConnectionMode();
$('#sideEndpoint').textContent = state.endpoint ? endpointLabel(state.endpoint) : '尚未配置 HTTPS 服务';
updateModelLabel();
updateSendState();
const sessionsRestored = restoreSessions();
sessionsRestored.then(() => fetchModels({ silent: true }));
updateMcpButton();
if (state.mcpEnabled) loadMcpTools({ silent: true });
