// These local Markdown blocks correspond to Card/CardGroup/Steps in the
// official Python output. Match entire runs before changing any of the blocks.
const docs = slug => '/oss/python/langchain/' + slug;
const integration = slug => '/oss/python/integrations/' + slug;
const tr = '/public/';
const trace = id => [tr + id + '/r', 'chart-line', 'horizontal'];
const cta = '了解更多';
const cardPlans = {
  overview: [
    [2, [docs('models'), 'refresh', cta], [docs('agents'), 'wand', cta],
      ['/oss/python/langgraph/overview', 'langgraph', cta], ['/langsmith/observability', 'langsmith', cta]],
  ],
  agents: [
    trace('1835d2f3-8da5-4e27-95d7-fb2c7d726ad5'),
    trace('79519c6b-9286-45f0-b5c6-9afaa5ef22f8'),
    trace('25a56e3b-08d0-4fcd-934e-a16c0a99d629'),
  ],
  models: [['#invoke', 'send', 'horizontal'], ['#stream', 'broadcast', 'horizontal'], ['#batch', 'grip-vertical', 'horizontal']],
  tools: [
    trace('d29da0cb-a0f6-4a14-b976-9f4154e46c4c'),
    trace('71fda0a0-84cc-4eb8-83a1-611ebbd675a5'),
    trace('9c20937f-20e4-4ed2-adfa-eeda6fd63997'),
    trace('2f82d8ae-bcf6-4b6d-94ee-0d724c30fa98'),
    trace('0a2f53f6-eaea-4092-b86b-c4e0a41998bc'),
    [docs('frontend/headless-tools'), 'device-desktop'],
  ],
  'short-term-memory': [
    trace('84968318-b031-4e9f-8728-b794b8a2955b'),
    [2, ['#trim-messages', 'scissors'], ['#delete-messages', 'trash'],
      ['#summarize-messages', 'stack-2'], ['自定义策略', 'adjustments']],
  ],
  streaming: [
    trace('16eb839b-dd05-461e-9f4f-563852f198e0'),
    trace('e729edb4-e67d-4418-85b3-e1ce4663e8e5'),
  ],
  'middleware/overview': [
    [2, [docs('middleware/built-in'), 'box'], [docs('middleware/custom'), 'code'],
      ['/python/langchain/middleware', 'book'], [integration('middleware'), 'plug'],
      [docs('test'), 'scale']],
  ],
  'middleware/built-in': [
    [2, [integration('middleware/anthropic'), 'anthropic'], [integration('middleware/aws'), 'brand-aws'],
      [integration('middleware/openai'), 'brand-openai']],
  ],
  'middleware/custom': [
    [2, ['#node-style-hooks', 'share'], ['#wrap-style-hooks', 'container']],
    [2, ['#decorator-based-middleware', 'at'], ['#class-based-middleware', 'braces']],
  ],
  'frontend/overview': [
    [3, [docs('frontend/markdown-messages'), 'markdown'], [docs('frontend/structured-output'), 'layout-grid'],
      [docs('frontend/reasoning-tokens'), 'brain'], [docs('frontend/generative-ui-overview'), 'wand']],
    [3, [docs('frontend/tool-calling'), 'tool'], [docs('frontend/headless-tools'), 'device-desktop'],
      [docs('frontend/human-in-the-loop'), 'user-check']],
    [3, [docs('frontend/branching-chat'), 'git-branch'], [docs('frontend/message-queues'), 'list-check']],
    [3, [docs('frontend/join-rejoin'), 'plug-connected'], [docs('frontend/time-travel'), 'clock']],
    [3, [docs('frontend/integrations/ai-elements'), 'package'], [docs('frontend/integrations/assistant-ui'), 'package'],
      [docs('frontend/integrations/openui'), 'package']],
  ],
  'frontend/generative-ui-overview': [
    [3, [docs('frontend/controlled-generative-ui'), 'components'], [docs('frontend/declarative-generative-ui'), 'schema'],
      [docs('frontend/open-ended-generative-ui'), 'world']],
  ],
  'frontend/integrations/overview': [
    [2, ...['copilotkit','ai-elements','assistant-ui','openui'].map(slug => [docs('frontend/integrations/'+slug), 'package'])],
  ],
  guardrails: [[2, ['确定性护栏', 'list-check'], ['基于模型的护栏', 'brain']]],
  'context-engineering': [
    [2, ['临时上下文', 'bolt'], ['持久上下文', 'database']],
    [2, ['#system-prompt', 'message-2'], ['#messages', 'messages'], ['#tools', 'tool'],
      ['#model', 'cpu'], ['#response-format', 'braces']],
  ],
  'mcp/index': [
    trace('a94096e8-5b52-4550-89f4-d4c40cff2834'),
    [2, [docs('mcp/tools'), 'tool'], [docs('mcp/connections'), 'plug'], [docs('mcp/auth'), 'lock']],
  ],
  'mcp/tools': [
    trace('d1f0e6b6-32e7-430e-a167-919f6427d4e2'),
    trace('e5bd94b5-4592-41c4-816b-265630c4af6d'),
    trace('bc364aff-d6df-4849-99b2-c943fd21cf75'),
  ],
  'multi-agent/subagents': [
    [docs('multi-agent/subagents-personal-assistant'), 'sitemap', cta],
    ['/oss/python/migrate/langgraph-supervisor', 'arrow-right', '查看指南'],
  ],
  'multi-agent/handoffs': [[docs('multi-agent/handoffs-customer-support'), 'users', cta]],
  'multi-agent/skills': [[docs('multi-agent/skills-sql-assistant'), 'wand', cta]],
  'multi-agent/router': [[docs('multi-agent/router-knowledge-base'), 'book']],
  'multi-agent/custom-workflow': [[docs('multi-agent/router-knowledge-base'), 'book', cta]],
  retrieval: [
    [docs('knowledge-base'), 'database', cta],
    [2, [integration('document_loaders'), 'file-import', cta], [integration('splitters'), 'scissors', cta],
      [integration('embeddings'), 'sitemap', cta], [integration('vectorstores'), 'database', cta],
      [integration('retrievers'), 'binoculars', cta]],
    [2, [docs('knowledge-base'), 'database', cta], ['/langsmith/evaluate-rag-tutorial', 'clipboard-check', cta]],
    ['/oss/python/deepagents/rag', 'robot', cta], ['/oss/python/langgraph/agentic-rag', 'robot', cta],
  ],
  'long-term-memory': [
    trace('3d5a77cf-c12e-449d-b76a-ecbf309338e7'),
    trace('2b3509b3-1566-442b-8db0-a9084656b78f'),
    trace('86a270f5-9c40-46c8-bccc-12595155f5bd'),
    trace('956e0e6e-14b8-47ba-b8e8-41eefe462f17'),
  ],
  'test/index': [
    [1, [docs('test/unit-testing'), 'flask'], [docs('test/integration-testing'), 'plug'], [docs('test/evals'), 'scale']],
  ],
};

const numberedSteps = {
  quickstart: [[
    '定义系统提示词', '创建工具', '配置模型', '添加记忆', '创建并运行智能体', '查看结果',
    '{#trace-agent-calls}',
  ]],
  deploy: [['打开智能体服务器（Agent Servers）','创建智能体服务器（Agent Server）','关联仓库','部署仓库',
    '{#3-test-your-application-in-studio}']],
  'deep-agent-from-scratch': [['安装软件包','配置 LangSmith API 密钥','添加模型供应商的 API 密钥','{#build-the-agent}']],
  'sql-agent': [
    ['安装依赖','配置 LangSmith','{#build-your-sql-agent}'],
    ['选择大语言模型（LLM）','配置数据库','添加与数据库交互的工具','创建智能体','运行智能体','在 Studio 中运行（可选）',
      '加入人工审核','{#next-steps}'],
  ],
};

const tags = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;');
const attr = (key, text) => ` ${key}="${tags(text)}"`;
function comparableLink(href) {
  if (!href || href.startsWith('#')) return href;
  try {
    const url = new URL(href,'https://docs.langchain.com');
    return url.pathname.replace(/\.mdx?$/, '').replace(/\/$/, '') + url.search + url.hash;
  } catch {
    return href;
  }
}

// Eligibility is line-based, only for the exact shapes observed in this corpus.
// Fenced code, including quoted code, is never a source of component markers.
function proseLines(lines) {
  const included = new Set();
  let fence = null;
  for (const [index,line] of lines.entries()) {
    const stripped = line.replace(/^(?: {0,3}> ?)+/, '');
    const mark = /^ {0,3}(`{3,}|~{3,})/.exec(stripped)?.[1];
    if (fence) {
      if (mark?.[0] === fence[0] && mark.length >= fence.length &&
          /^ {0,3}(?:`+|~+)[ \t]*$/.test(stripped)) fence = null;
    } else if (mark) fence = mark;
    else included.add(index);
  }
  return included;
}

const linked = '\\[([^\\]\\n]+)\\]\\(([^\\s)]+)\\)';
const quote = new RegExp('^> (?:\\[card\\] )?' + linked + '$');
const bullet = new RegExp('^- ' + linked + '[：:]\\s*(.+)$');
const heading = new RegExp('^### ' + linked + '$');
const inlineTutorial = new RegExp('^(完整实现(?:见|请参阅))' + linked + '。(.*)$');

function collectCards(lines, slug) {
  const eligible = proseLines(lines);
  const candidates = [];
  for (let i=0; i<lines.length; i++) {
    if (!eligible.has(i)) continue;
    const line = lines[i];
    const linkQuote = quote.exec(line);
    const titleQuote = /^> (?:\*\*([^*]+)\*\*|(自定义策略))$/.exec(line);
    if (linkQuote || titleQuote) {
      let end = i+1;
      while (/^>(?: |$)/.test(lines[end] || '')) end++;
      if (end === i+1 || lines[i+1].trim() !== '>') continue;
      candidates.push({
        from:i, to:end, title:linkQuote?.[1] || titleQuote[1] || titleQuote[2], href:linkQuote?.[2],
        body:lines.slice(i+2,end).map(text => text.replace(/^> ?/, '')).join('\n').trim(),
      });
      i = end-1;
      continue;
    }
    const list = bullet.exec(line);
    if (list) {
      candidates.push({from:i,to:i+1,title:list[1],href:list[2],body:list[3]});
      continue;
    }
    const h = slug === 'test/index' && heading.exec(line);
    if (h && !lines[i+1] && lines[i+2]?.trim() && !lines[i+3]) {
      const anchor = h[1].normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s_-]/gu,' ').trim().replace(/[\s_]+/g,'-');
      candidates.push({from:i,to:i+3,title:h[1],href:h[2],body:lines[i+2],anchor});
      continue;
    }
    const tutorial = /^multi-agent\/(?:handoffs|skills)$/.test(slug) && inlineTutorial.exec(line);
    if (tutorial) candidates.push({from:i,to:i+1,title:tutorial[2],href:tutorial[3],body:tutorial[4],prefix:tutorial[1]+'。'});
  }
  return candidates;
}

function cardSource(candidate, spec) {
  const [,icon,variant] = spec;
  const {title, href, body, anchor} = candidate;
  return '<Card' + attr('title',title) + attr('icon',icon) +
    (href ? attr('href',href) + ' arrow' : '') +
    (anchor ? attr('anchor',anchor) : '') +
    (variant === 'horizontal' ? ' horizontal' : variant ? attr('cta',variant) : '') +
    ' rich>\n' + body + '\n</Card>';
}

function restoreCards(markdown, slug) {
  const plans = Object.hasOwn(cardPlans,slug) && cardPlans[slug];
  if (!plans) return markdown;
  const lines = markdown.split('\n');
  const candidates = collectCards(lines,slug);
  const edits = [];
  let consumed = 0;
  for (const plan of plans) {
    const group = typeof plan[0] === 'number';
    const specs = group ? plan.slice(1) : [plan];
    const at = candidates.findIndex((_,k) => k >= consumed && specs.every(([key], j) => {
      const c = candidates[k+j];
      const prev = candidates[k+j-1];
      return c?.body && (c.href ? comparableLink(c.href) : c.title) === key &&
        (!j || lines.slice(prev.to,c.from).every(line => !line.trim()));
    }));
    if (at === -1) continue;
    const chosen = candidates.slice(at,at+specs.length);
    const content = chosen.map((c,i) => cardSource(c,specs[i])).join('\n');
    edits.push({from:chosen[0].from, to:chosen.at(-1).to, text:group
      ? `<CardGroup cols={${plan[0]}}>\n${content}\n</CardGroup>`
      : (chosen[0].prefix ? chosen[0].prefix+'\n\n' : '')+content});
    consumed = at+specs.length;
  }
  for (const {from,to,text} of edits.reverse()) lines.splice(from,to-from,text);
  return lines.join('\n');
}

function restoreSteps(markdown, slug) {
  if (!Object.hasOwn(numberedSteps, slug) && slug !== 'philosophy') return markdown;
  const lines = markdown.split('\n');
  const eligible = proseLines(lines);
  const edits = [];
  if (slug === 'philosophy') {
    const targets = ['让开发者能用上最合适的模型。', '让模型更容易编排涉及外部数据和计算的复杂流程。'];
    const stepRegex = /^([12])\. \*\*([^*]+)\*\* (.+)$/;
    const from = lines.findIndex((line,i) => {
      const pair = [stepRegex.exec(line),stepRegex.exec(lines[i+1] || '')];
      return eligible.has(i) && eligible.has(i+1) && pair.every((p,j) => p?.[1] === String(j+1) && p[2] === targets[j]);
    });
    if (from >= 0) edits.push([from, from+2, targets.map((title,j) => [
      title, stepRegex.exec(lines[from+j])[3],
    ])]);
  } else {
    for (const plan of numberedSteps[slug]) {
      const indices = plan.slice(0,-1).map((title,j) => lines.findIndex((line,i) =>
        eligible.has(i) && line === `**${j+1}. ${title}**`));
      const stop = lines.findIndex((line,i) => eligible.has(i) && i > indices.at(-1) && line.startsWith('#') && line.endsWith(plan.at(-1)));
      if (stop === -1 || indices.some((index,j) => index < 0 || (j > 0 && index <= indices[j-1]))) continue;
      edits.push([indices[0],stop,indices.map((index,j) => [
        plan[j], lines.slice(index+1,indices[j+1] ?? stop).join('\n').trim(),
      ])]);
    }
  }
  for (const [from,to,steps] of edits.reverse()) {
    lines.splice(from,to-from, '<Steps>\n' + steps.map(([title,body]) =>
      '<Step'+attr('title',title)+'>\n\n'+body+'\n\n</Step>').join('\n') + '\n</Steps>\n');
  }
  return lines.join('\n');
}

export function restoreDocumentationCardsAndSteps(markdown, slug) {
  return restoreSteps(restoreCards(markdown, slug),slug);
}
