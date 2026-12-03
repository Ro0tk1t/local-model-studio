# Local Studio 多模态模型工作台

一个本地优先的多模态模型工作台：纯 HTML/CSS/JS 前端 + 零依赖 Node 代理服务，连接任意 OpenAI 兼容端点，支持对话、图像、语音、视频生成，以及 MCP 工具调用。所有数据（会话、配置、密钥）都保存在本机浏览器和本机文件里。

## 功能

- **多模态对话**：文本 + 图片 + 音频 + 视频输入，流式输出，思考过程面板（`reasoning_effort` / `chat_template_kwargs`）
- **图像生成**（`/v1/images/generations`）、**语音合成**（`/v1/audio/speech`）、**音频转写**（`/v1/audio/transcriptions`）、**视频生成**（`/v1/videos` + 轮询任务状态）
- **会话管理**：本地持久化、重命名、删除、导入导出
- **MCP 工具**：在对话中调用 MCP 服务器的工具，最多 8 轮工具循环，消息里内嵌工具调用面板

## 快速开始

```bash
npm test          # node --test tests/（7 个测试，无需网络）
node server.mjs   # 默认 http://127.0.0.1:4173
```

环境变量：`PORT`（默认 4173）、`HOST`（默认 127.0.0.1）、`MCP_CONFIG_PATH`（默认项目根 mcp.json）。

页面里填模型服务地址（OpenAI 兼容，如 llama.cpp / vLLM 的 `http://127.0.0.1:8080/v1`）和 API Key 即可使用；Key 只随请求转发给所填服务。

## 两种托管模式

| 模式 | 页面来源 | 模型请求 | MCP 本地服务器（mcp.json） |
| --- | --- | --- | --- |
| **mjs 代理模式** | server.mjs（4173） | 经本机代理转发，无跨域问题 | ✅ 经代理调用 |
| **静态托管模式** | 任意静态服务器（如 `llama serve --path dist`） | 浏览器直连模型服务（需 CORS），检测不到代理接口时自动降级 | ❌ 不加载（无代理可走） |

`dist/` 是 `public/` 的同步副本，用于静态托管；改动 `public/` 后执行 `cp public/* dist/` 并更新 `index.html` 里的 `?v=N` 缓存版本。

## MCP 工具

点击输入区的“MCP 工具”按钮打开管理弹窗：

- **本地服务器**（仅 mjs 模式显示）：来自项目根 `mcp.json`，server.mjs 按 mcp.json 启动/连接，支持 stdio 和 http 两种传输；修改文件自动重建连接
- **远程服务器**（浏览器直连）：弹窗内添加，支持编辑、删除；添加/保存时先发 MCP 握手探活，连接成功才保存；保存的配置在本浏览器 localStorage（含请求头里的密钥，只发给你填的服务）
- **可用工具列表**：每行显示 `服务器 / 工具名`、调用链路（本机代理 / 浏览器直连）、描述与参数（`*` 为必填）

### mcp.json 格式

```json
{
  "servers": {
    "demo": {
      "transport": "stdio",
      "command": "node",
      "args": ["examples/mcp-demo-server.mjs"]
    },
    "remote": {
      "transport": "http",
      "url": "http://127.0.0.1:8000/mcp",
      "headers": { "Authorization": "Bearer ..." }
    },
    "off": { "transport": "http", "url": "https://example.com/mcp", "disabled": true }
  }
}
```

`url` 必须填 MCP 端点的完整路径（例如 Python MCP SDK 服务是 `http://127.0.0.1:8000/mcp`，只填裸地址会 404）。

### 浏览器直连与 CORS

- 无会话、未配置认证头时，页面以**简单请求**直发（JSON 体 + `text/plain`），浏览器不发 OPTIONS 预检；服务器只要在响应带 `Access-Control-Allow-Origin` 即可用
- 服务器严格要求 `application/json`，或需要 `mcp-session-id` / 认证头时，自动回退标准请求，此时服务器必须支持 **OPTIONS 预检**（回 `204` + `Access-Control-Allow-*`），并且要让浏览器读到会话头：`Access-Control-Expose-Headers: mcp-session-id`
- 例：Python MCP SDK + uvicorn 的服务默认无 CORS，浏览器直连会一直 400；要么在服务端加 Starlette `CORSMiddleware`（含 `expose_headers=["mcp-session-id"]`），要么在 mjs 模式下走 mcp.json 经本机代理（无 CORS）

## HTTP 接口（server.mjs）

| 路径 | 说明 |
| --- | --- |
| `GET /api/health` | 健康检查 |
| `GET /api/models?endpoint=` | 拉取模型列表，`x-local-api-key` 头透传为 Bearer |
| `POST /api/chat?endpoint=` | 转发 `/v1/chat/completions`（流式透传） |
| `POST /api/image?endpoint=` | 转发 `/v1/images/generations` |
| `POST /api/speech?endpoint=` | 转发 `/v1/audio/speech`（二进制透传） |
| `POST /api/transcribe?endpoint=` | 转发 `/v1/audio/transcriptions`（multipart 透传） |
| `POST /api/video?endpoint=` / `GET /api/video-status?endpoint=&id=` | 视频生成与任务查询 |
| `GET /api/mcp/tools` / `POST /api/mcp/call` | 列出/调用 mcp.json 中的本地 MCP 服务器 |

安全：端点校验仅允许 http/https、拒绝账号信息与查询参数；静态文件防路径穿越；响应带 CSP / `frame-ancestors 'none'`。

## 目录结构

```
public/    前端（index.html / app.js / styles.css），零构建
dist/      public 的同步副本（静态托管用）
server.mjs 代理与静态服务（零依赖）
mcp.mjs    MCP 宿主（stdio + http 传输，按 mcp.json 重建）
mcp.json   本地 MCP 服务器配置
examples/  最小 stdio MCP 演示服务器
tests/     node:test 服务端 + MCP 测试（npm test）
```
