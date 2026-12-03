import { createInterface } from 'node:readline';

const rl = createInterface({ input: process.stdin });

const tools = [
  {
    name: 'echo',
    description: '把输入的文本原样返回，用于测试 MCP 工具链路',
    inputSchema: { type: 'object', properties: { text: { type: 'string', description: '要回显的文本' } }, required: ['text'] }
  },
  {
    name: 'now',
    description: '返回本机当前日期时间（ISO 格式）',
    inputSchema: { type: 'object', properties: {} }
  }
];

function handle(message) {
  if (!message || typeof message !== 'object' || message.id === undefined) return;
  let result;
  switch (message.method) {
    case 'initialize':
      result = {
        protocolVersion: message.params?.protocolVersion || '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'local-studio-demo', version: '1.0.0' }
      };
      break;
    case 'tools/list':
      result = { tools };
      break;
    case 'tools/call':
      if (message.params?.name === 'echo') {
        result = { content: [{ type: 'text', text: `echo：${String(message.params.arguments?.text ?? '')}` }] };
      } else if (message.params?.name === 'now') {
        result = { content: [{ type: 'text', text: new Date().toISOString() }] };
      } else {
        result = { isError: true, content: [{ type: 'text', text: `未知工具：${message.params?.name}` }] };
      }
      break;
    default:
      result = { isError: true, content: [{ type: 'text', text: `未知方法：${message.method}` }] };
  }
  process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', id: message.id, result })}\n`);
}

rl.on('line', (line) => {
  try { handle(JSON.parse(line)); } catch { /* 忽略无法解析的行 */ }
});
