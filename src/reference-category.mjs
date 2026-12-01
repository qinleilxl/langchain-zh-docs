import { categoryOverviewHTML, referenceCategoryContent } from './reference-category-content.mjs';

// Category membership comes from the rendered official HTML, not the
// package-wide Classes/Functions lists found in the Markdown export.
const official = 'https://reference.langchain.com';
const middlewarePath = '/python/langchain/agents/middleware/';
const categorySlug = 'langchain/middleware';
// Older Chinese versions exposed this member as a heading on the category.
const middlewareStateSchemaBookmark = 'langchain.agents.middleware.AgentMiddleware.state_schema';
const guide = '/docs/middleware/overview/';
const guideSource = 'https://docs.langchain.com/oss/python/langchain/middleware';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const inlineCode = value => escape(value).replace(/`([^`\r\n]+)`/g, '<code>$1</code>');

const groupDefinitions = [
  {
    kind: 'class', label: '类', id: 'section-classes',
    rows: [
      ['summarization/SummarizationMiddleware', '接近词元上限时总结对话历史。达到设定的词元数后，会自动总结较早的消息，保留近期对话。'],
      ['human_in_the_loop/HumanInTheLoopMiddleware', '暂停智能体，以便在工具实际运行前由人工审核。对 `interrupt_on` 中的工具调用，可以批准、编辑、拒绝或直接响应。'],
      ['model_call_limit/ModelCallLimitMiddleware', '跟踪模型调用次数并实施上限。智能体运行期间若达到指定的调用次数，可以终止运行。'],
      ['tool_call_limit/ToolCallLimitMiddleware', '跟踪工具调用次数并实施上限。调用超出上限时可以终止或限制执行。'],
      ['model_fallback/ModelFallbackMiddleware', '模型调用出错时自动切换到备用模型，依次重试直至成功或用尽备用模型。主模型在 `create_agent` 中指定。'],
      ['pii/PIIMiddleware', '检测并处理对话中的个人可识别信息（PII）。可按配置处理常见类型，例如电子邮箱和信用卡号码。'],
      ['todo/TodoListMiddleware', '为智能体提供待办事项管理功能。通过 `write_todos` 工具，智能体可为复杂的多步骤任务创建并维护待办清单。'],
      ['tool_selection/LLMToolSelectorMiddleware', '调用主模型之前，先用大语言模型筛选与用户请求最相关的工具。'],
      ['tool_retry/ToolRetryMiddleware', '自动重试失败的工具调用。支持指定触发重试的异常，以及配置指数退避策略。'],
      ['tool_emulator/LLMToolEmulator', '用大语言模型模拟指定工具的执行，适合测试。默认情况下（`tools=None`）模拟所有工具。'],
      ['context_editing/ContextEditingMiddleware', '自动裁剪工具结果，以控制上下文大小。输入词元数超过设定阈值时应用一系列编辑操作。'],
      ['shell_tool/ShellToolMiddleware', '为智能体注册一个使用持久会话的 Shell 工具。可根据部署环境的安全要求选择执行策略。'],
      ['file_search/FilesystemFileSearchMiddleware', '在本地文件系统提供 Glob 和 Grep 工具，可分别按文件路径和文件内容搜索。'],
      ['types/AgentMiddleware', '智能体中间件的基类。继承它并实现相应方法，即可在智能体主循环的各步骤之间定制行为。'],
      ['types/AgentState', '定义智能体的状态结构。'],
      ['types/ModelRequest', '保存智能体发给模型的请求信息。'],
      ['types/ModelResponse', '模型调用的结果，包括消息及可选的结构化输出。通常包含一条 `AIMessage`，也可能包含一条 `ToolMessage`。'],
      ['context_editing/ClearToolUsesEdit', '配置在超过词元上限时如何清除工具输出。'],
      ['human_in_the_loop/InterruptOnConfig', '配置哪些操作需要人工介入。这是 `HumanInTheLoopMiddleware.__init__` 所使用的配置格式。'],
    ],
  },
  {
    kind: 'function', label: '函数', id: 'section-functions',
    rows: [
      ['types/before_agent', '使用 `before_agent` 钩子动态创建中间件的装饰器。'],
      ['types/before_model', '使用 `before_model` 钩子动态创建中间件的装饰器。'],
      ['types/after_model', '使用 `after_model` 钩子动态创建中间件的装饰器。'],
      ['types/after_agent', '使用 `after_agent` 钩子动态创建中间件的装饰器。异步钩子名为 `aafter_agent`。'],
      ['types/wrap_model_call', '将接收处理器回调的函数包装为带有 `wrap_model_call` 钩子的中间件，可拦截模型调用、重试并处理错误。'],
      ['types/wrap_tool_call', '将接收处理器回调的函数包装为带有 `wrap_tool_call` 钩子的中间件，可拦截工具调用。异步钩子名为 `awrap_tool_call`。'],
      ['types/dynamic_prompt', '用来动态生成模型系统提示词的装饰器。它通过 `wrap_model_call` 创建处理提示词的中间件。'],
      ['types/hook_config', '配置中间件钩子行为的装饰器。可用于中间件类中的 `before_model` 或 `after_model` 方法。'],
    ],
  },
  {
    kind: 'type', label: '类型', id: 'section-types',
    rows: [
      ['summarization/ContextSize', '指定上下文大小的联合类型。可使用模型最大输入词元数的比例、词元数或消息数。'],
    ],
  },
  {
    kind: 'constant', label: '常量', badge: '属性', id: 'section-constants',
    rows: [
      ['summarization/ContextFraction', '模型允许的最大输入词元数的比例。'],
      ['summarization/ContextTokens', '词元的绝对数量。'],
      ['summarization/ContextMessages', '消息的绝对数量。'],
    ],
  },
];

const overview = {kind:'overview', id:'section-overview', title:'概览', depth:2};
const notice = {
  label:'参考文档',
  href:guide,
  linkLabel:'中间件指南',
  text:'本页提供中间件的 API 参考。概念、教程和用法示例请参阅中间件指南。',
};
const svg = paths => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const icons = {
  class: svg('<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM12 12l8-4.5M12 12v9m0-9L4 7.5"/>'),
  function: svg('<path d="m7 8-4 4 4 4m10-8 4 4-4 4m-3-12-4 16"/>'),
  type: svg('<path d="M14 3v4a1 1 0 0 0 1 1h4m-2 13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2ZM11 18h2m-1 0v-7m-3 1v-1h6v1"/>'),
  constant: svg('<path d="M5 9h14M5 15h14M11 4 7 20M17 4l-4 16"/>'),
  notice: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3.5v.1"/>'),
  chevron: svg('<path d="m9 6 6 6-6 6"/>'),
};

const isMiddlewareCategory = (page, language) => language?.id==='python' && page?.slug===categorySlug;

// The generated overview anchor must be registered in the build's route index
// as well as emitted in HTML so other pages can safely link to it.
export function referenceCategoryAnchorIds(page, language) {
  if (isMiddlewareCategory(page,language)) return [overview.id,...groupDefinitions.map(group=>group.id),middlewareStateSchemaBookmark];
  const groups = referenceCategoryContent(page,language)?.groups;
  return groups ? [overview.id,...groups.map(group=>group.id)] : [];
}

const renderNotice = (title, html) => `<aside class="ref-category-notice" aria-label="${escape(title)}"><span class="ref-category-notice-icon">${icons.notice}</span><div>
    <strong class="ref-category-notice-title">${escape(title)}</strong>
    ${html}
  </div></aside>`;

export function referenceCategory(page, language, reference, resolveReferenceURL) {
  const middleware = isMiddlewareCategory(page,language);
  const content = middleware ? null : referenceCategoryContent(page,language);
  if (!middleware && !content) return null;
  const groups = content?.groups || groupDefinitions.map(group=>({...group,rows:group.rows.map(([path,description])=>({
    name:path.split('/').at(-1),description,source:official+middlewarePath+path,
    bookmark:path==='types/AgentMiddleware' ? middlewareStateSchemaBookmark : null,
  }))}));
  const sections=groups.map(group=>({...group,rows:group.rows.map(row=>({
    ...row,href:resolveReferenceURL?.(row.source,reference)||row.source,
  }))}));
  const cards = sections.map(group=>`<section id="${group.id}" class="ref-category-group" data-kind="${group.kind}" aria-labelledby="${group.id}-heading">
  <h2 id="${group.id}-heading">${icons[group.kind]}${group.label}</h2>
  <div class="ref-category-cards">${group.rows.map(row=>`<a class="ref-category-card" href="${escape(row.href)}">
    <div class="ref-category-card-body"><div class="ref-category-card-title"><span class="ref-category-kind">${group.badge||group.label}</span><h3${row.bookmark ? ` id="${escape(row.bookmark)}"` : ''}><code>${escape(row.name)}</code></h3></div>
    <div class="ref-category-card-description"><p>${inlineCode(row.description)}</p></div></div>${icons.chevron}</a>`).join('\n')}</div></section>`).join('\n');
  const overviewHTML=content ? categoryOverviewHTML(page,content,renderNotice) :
    renderNotice(notice.label,`<p>本页提供<strong>中间件的 API 参考</strong>。概念、教程和用法示例请参阅<a href="${notice.href}">${notice.linkLabel}</a>。</p>`)+'\n  '+page.doc.html;
  const html = `<section id="${overview.id}" class="prose ref-prose ref-category-overview" aria-label="${overview.title}">
  ${overviewHTML}</section>
  ${cards}`;
  const markdown = content ? '# '+page.title+'\n\n'+content.markdown+'\n' : [
    '# '+page.title,
    '> **'+notice.label+'**\n> 本页提供**中间件的 API 参考**。概念、教程和用法示例请参阅[中间件指南]('+guideSource+')。',
    page.rawBody?.trim(),
    ...sections.map(group=>`## ${group.label}\n\n${group.rows.map(row=>`- [\`${row.name}\`](${row.source})：${row.description}`).join('\n')}`),
  ].filter(Boolean).join('\n\n');
  return {
    title:page.title,
    breadcrumbs:[
      {label:language.label, href:language.home},
      {label:'langchain', href:language.bySlug.get('langchain')?.url || official+'/python/langchain'},
      {label:page.title},
    ],
    ...(middleware ? {notice} : {}),
    html,
    toc:[overview,...sections.map(group=>({title:group.label, kind:group.kind, id:group.id, count:group.rows.length, depth:2}))],
    markdown,
  };
}
