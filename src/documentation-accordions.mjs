import { escapeHTML as E } from './template.mjs';

// The Markdown export encodes accordions as blockquotes. Some translated
// chapters kept the quoted body but changed the header to a bold label.
// Keep the compatibility list page-specific: an unrelated callout with the
// same heading must not become a disclosure.
const translatedHeaders = new Map(Object.entries({
  'changelog-py': ['使用 Responses API 时禁用数据保留'],
  'mcp/index': ['LangChain 文档 MCP 服务器'],
  'middleware/built-in': [
    '配置选项', '工具错误处理的完整示例', '完整示例', '捕获错误并继续',
    '回退到另一个模型', '所有备用模型拒绝后回复用户', '编写自定义处理逻辑',
  ],
  'middleware/custom': ['执行流程'],
  models: [
    '流式输出进阶', '流式事件', '聊天模型的自动流式模式', '工具执行循环',
    '强制工具调用', '并行工具调用', '流式工具调用', '示例：同时返回消息和已解析结构',
    '示例：嵌套结构', '更新或覆盖模型能力数据', '异常类型', '初始化并使用限速器',
    '自定义基础 URL', '配置 HTTP 代理', '关键配置项', '带默认值的可配置模型',
    '以声明式方式使用可配置模型',
  ],
}).map(([slug, headers]) => [slug, new Set(headers)]));

const anyFence = /^( {0,3})(`{3,}(?!`)|~{3,}(?!~))(.*)$/;

function fenceMarker(line) {
  const match = anyFence.exec(line);
  if (!match || (match[2][0] === '`' && match[3].includes('`'))) return null;
  return { marker: match[2][0], length: match[2].length, remainder: match[3] };
}

function accordionTitle(line, pageSlug) {
  const explicit = /^ {0,3}\[accordion\][ \t]+(\S.*?)\s*$/.exec(line)?.[1];
  if (explicit) return explicit;
  const bold = /^ {0,3}\*\*([^*]+)\*\*\s*$/.exec(line)?.[1];
  return translatedHeaders.get(pageSlug)?.has(bold) ? bold : null;
}

export function documentationDisclosure(titleHTML, bodyHTML, kind = 'accordion') {
  return `<details class="doc-${kind}"><summary><span>${titleHTML}</span></summary>\n<div class="doc-disclosure-body">${bodyHTML}</div>\n</details>\n`;
}

export function renderQuotedAccordions(text, parseBlock, parseInline, pageSlug) {
  const lines = text.split('\n');
  let title = accordionTitle(lines[0], pageSlug);
  if (!title) return null;

  // Adjacent disclosable quotes are sometimes combined into a single Marked
  // token. Do not treat a marker inside a code fence as a new disclosure.
  const sections = [];
  let sectionStart = 1, fence = null;
  for (let i = 1; i < lines.length; i++) {
    const boundary = fenceMarker(lines[i]);
    if (fence) {
      if (boundary?.marker === fence.marker && boundary.length >= fence.length &&
          !boundary.remainder.trim()) fence = null;
      continue;
    }
    if (boundary) {
      fence = boundary;
      continue;
    }
    const nextTitle = accordionTitle(lines[i], pageSlug);
    if (!nextTitle) continue;
    sections.push([title, lines.slice(sectionStart, i).join('\n')]);
    title = nextTitle;
    sectionStart = i + 1;
  }
  sections.push([title, lines.slice(sectionStart).join('\n')]);
  if (sections.some(([,body]) => !body.trim())) return null;
  return sections.map(([label, body]) => documentationDisclosure(parseInline(label), parseBlock(body))).join('');
}

// The complete example component was flattened to a bold title and a fenced
// code block when these pages were translated. Restore only the exact pairs
// verified against the corresponding English pages.
const completeExamples = new Map(Object.entries({
  quickstart: '完整示例代码',
  retrieval: '完整示例：基于 LangGraph 的 llms.txt 实现智能体式 RAG',
  'multi-agent/handoffs-customer-support': '完整代码',
  'multi-agent/router-knowledge-base': '查看完整代码',
  'multi-agent/subagents-personal-assistant': '查看完整代码',
}));

export function documentationFullExamples(pageSlug) {
  const name = 'documentationFullExample';
  const title = completeExamples.get(pageSlug);
  return {
    name,
    level: 'block',
    childTokens: ['body'],
    tokenizer(src) {
      if (!title) return;
      const heading = `**${title}**\n`;
      if (!src.startsWith(heading)) return;
      const prefix = /^\s*\n/.exec(src.slice(heading.length));
      if (!prefix) return;
      const bodyStart = heading.length + prefix[0].length;
      // Retrieval introduces its example with a translated description.
      const intro = pageSlug === 'retrieval'
        ? /^这个示例实现了一个[^\n]+\n\n/.exec(src.slice(bodyStart))?.[0] ?? ''
        : '';
      const start = bodyStart + intro.length;
      const lines = src.slice(start).split('\n');
      const opening = fenceMarker(lines[0]);
      if (!opening) return;
      let size = lines[0].length;
      for (const line of lines.slice(1)) {
        size += 1 + line.length;
        const candidate = fenceMarker(line);
        if (candidate?.marker === opening.marker && candidate.length >= opening.length &&
            !candidate.remainder.trim()) {
          const raw = src.slice(0, start + size);
          return {type:name, raw, title, body:this.lexer.blockTokens(src.slice(bodyStart, start + size))};
        }
      }
    },
    renderer(token) {
      return documentationDisclosure(E(token.title), this.parser.parse(token.body), 'example');
    },
  };
}

function quoteSection(title, lines) {
  return [`> [accordion] ${title}`, '>', ...lines.map(line => line ? `> ${line}` : '>')];
}

// These four translations flattened the source disclosures into sections.
// Reinsert only wrapper lines: the Chinese headings, generated IDs, prose,
// original code and links are still parsed by their ordinary renderers.
export function restoreFlattenedAccordions(markdown, pageSlug) {
  if (!['messages', 'tools', 'guardrails', 'human-in-the-loop'].includes(pageSlug)) return markdown;
  const lines = markdown.split('\n');
  const positions = new Map();
  let fence = null;
  for (const [index, line] of lines.entries()) {
    const boundary = fenceMarker(line);
    if (fence) {
      if (boundary?.marker === fence.marker && boundary.length >= fence.length &&
          !boundary.remainder.trim()) fence = null;
    } else if (boundary) {
      fence = boundary;
    } else {
      positions.set(line, positions.has(line) ? -1 : index);
    }
  }
  const wrappers = [];
  const wrap = (title, after, before, render = body => quoteSection(title, body)) => {
    const start = positions.get(after), end = positions.get(before);
    if (start !== undefined && end !== undefined && start >= 0 && start < end) {
      wrappers.push({start,end,render});
    }
  };
  if (pageSlug === 'messages') {
    wrap('属性', '#### 属性 {#ai-message-attributes}', '#### 工具调用 {#tool-calls}');
    wrap('属性', '#### 属性 {#tool-message-attributes}', '> `artifact` 字段保存不发给模型、但可由程序读取的补充数据。可以用它存放原始结果、调试信息或供下游处理的数据，而不占用模型上下文。', body => {
      // The following callout is adjacent to, but outside, the disclosure.
      // Move its own opening back outside before restoring its nested example.
      const note = body.lastIndexOf('> [!NOTE]');
      if (note < 0) return body;
      return [...quoteSection('属性', body.slice(0, note - 1)), '', ...body.slice(note)];
    });
    wrap('示例：用 artifact 保存检索元数据', '##### 示例：用 artifact 保存检索元数据', '## 消息内容 {#message-content}', body => {
      const divider = body.lastIndexOf('***');
      if (divider < 0) return body;
      const nested = quoteSection('示例：用 artifact 保存检索元数据', body.slice(0, divider));
      return [...nested.map(line => `> ${line}`), '', ...body.slice(divider)];
    });
    const groups = [
      ['基本内容块', 3], ['多模态内容块', 5], ['工具调用', 3],
      ['服务端工具执行', 3], ['提供商专有内容块', 1],
    ];
    for (const [index, [title, childCount]] of groups.entries()) {
      const nextHeading = index + 1 < groups.length ? `#### ${groups[index + 1][0]}` : '其他提供商专有的内容类型，可查阅各模型提供商的[参考文档](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。';
      wrap(title, `#### ${title}`, nextHeading, body => {
        const start = positions.get(`#### ${title}`);
        const children = body.flatMap((line, i) => /^##### `\w+`$/.test(line) && positions.get(line) === start + i ? [i] : []);
        if (children.length !== childCount) return body;
        const nested = children.flatMap((offset, i) => {
          const label = body[offset].slice('##### '.length);
          return [...quoteSection(label, body.slice(offset, children[i + 1] ?? body.length)), ''];
        });
        return quoteSection(title, [...body.slice(0, children[0]), ...nested]);
      });
    }
  } else if (pageSlug === 'tools') {
    wrap('从旧版注入方式迁移', '#### 从旧版注入方式迁移 {#migrate-from-older-injection-patterns}', '## 执行工具 {#tool-execution}');
  } else if (pageSlug === 'guardrails') {
    wrap('内置 PII 类型和配置', '#### 内置 PII 类型和配置', 'PII 检测能力的完整说明见[中间件文档](https://docs.langchain.com/oss/python/langchain/middleware.md#pii-detection)。');
  } else if (pageSlug === 'human-in-the-loop') {
    wrap('配置选项', '### 配置选项', '## 条件中断 {#conditional-interrupts}');
  }
  for (const {start,end,render} of wrappers.sort((a,b) => b.start - a.start)) {
    const original = lines.slice(start, end);
    // Do not consume the separator before unrelated Markdown. Prefixing it
    // with '>' could make CommonMark merge the following prose into a quote.
    let stop = original.length;
    while (stop && !original[stop - 1].trim()) stop--;
    lines.splice(start, stop, ...render(original.slice(0, stop)));
  }
  return lines.join('\n');
}
