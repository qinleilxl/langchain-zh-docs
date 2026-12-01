// Layouts whose original tab labels survived as details or adjacent subheadings.
// The quoted [tab] blocks are instead detected in the translated content itself.
export const detailTabLayouts = {
  quickstart: [
    ['set-up-api-keys', ['OpenAI','Google Gemini','Claude (Anthropic)','OpenRouter','Fireworks','Baseten','Ollama','Azure','AWS Bedrock','HuggingFace','其他供应商'], '模型供应商', 'provider'],
    // The examples also sit inside the last step once the step layout is restored.
    [null, ['LangChain 智能体','Deep Agents'], '智能体输出对比'],
  ],
  models: [
    ['initialize-a-model', ['OpenAI','Anthropic','Azure','Google Gemini','AWS Bedrock','HuggingFace','OpenRouter'], '模型供应商', 'provider'],
    ['structured-output', ['Pydantic','TypedDict','JSON Schema'], '结构化输出类型'],
    ['token-usage', ['回调处理器','上下文管理器'], 'Token 用量示例'],
  ],
};

// [parent heading ID, panel heading IDs, last panel's final block shape, group label, sync]
// The number of blocks indicated by the shape prevents nearby shared notes from
// being swept into the final tab. Missing or changed ranges remain readable.
const decisions = ['批准-approve','编辑-edit','拒绝-reject','直接回复-respond'];
const contextTabs = ['状态','存储','运行时上下文'];
const contextIds = (n, labels = contextTabs) => labels.map(s => s+(n===1?'':'-'+n));
export const headingTabLayouts = {
  messages: [
    ['standard-content-blocks', ['anthropic','openai'], ['code','code'], '消息提供商', 'provider'],
  ],
  tools: [
    ['dynamic-tool-selection', ['状态','存储','运行时上下文'], ['p','code'], '上下文来源'],
    ['dynamic-tool-selection', ['筛选预先注册的工具','在运行时注册工具'], ['p','p','ol','code','p','ul','aside'], '动态工具选择方法'],
  ],
  'context-engineering': [
    ...['system-prompt','messages','selecting-tools','model','selecting-formats','reads'].map((anchor,i)=>[anchor,contextIds(i+1),['p','code'],'上下文来源']),
    ['writes', contextIds(7,contextTabs.slice(0,2)), ['p','code'], '写入目标'],
  ],
  'human-in-the-loop': [
    ['read-the-response-schema', decisions, ['p','code','code','code'], '响应模式'],
    ['decision-types', decisions.map(s=>s+'-2'), ['p','code','p'], '决定类型'],
  ],
  'long-term-memory': [
    ['usage', ['inmemorystore','postgresql'], ['code','aside','code'], '记忆存储'],
    ['memory-storage', ['inmemorystore-2','postgresql-2'], ['code'], '记忆存储'],
    ['read-long-term-memory-in-tools', ['inmemorystore-3','postgresql-3'], ['code','trace'], '记忆存储'],
    ['write-long-term-memory-from-tools', ['inmemorystore-4','postgresql-4'], ['code','trace'], '记忆存储'],
  ],
};
