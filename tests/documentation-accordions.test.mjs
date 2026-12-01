import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Marked } from 'marked';
import { markdownToDocument, readFrontmatter } from '../src/markdown.mjs';
import { restoreFlattenedAccordions } from '../src/documentation-accordions.mjs';

const page = slug => ({ slug, source:`https://docs.langchain.com/oss/python/langchain/${slug}` });
const render = (slug, markdown = load(slug)) => markdownToDocument(markdown, page(slug), new Map());
const load = slug => readFrontmatter(readFileSync(new URL(`../content/${slug}.md`, import.meta.url), 'utf8'))[1];

test('quoted accordions support nested and adjacent items and retain content and safety rules', () => {
  const md = [
    '> [accordion] 第一项',
    '>',
    '> [正文链接](#正文) 与 [不安全链接](javascript:alert%281%29)。',
    '>',
    '> > [accordion] 子项 `API`',
    '> >',
    '> > 子项的正文。',
    '>',
    '> ```text',
    '> [accordion] 这是原样复制的代码',
    '> ```',
    '>',
    '> [accordion] 第二项',
    '>',
    '> ## 正文标题 {#正文}',
    '>',
    '> 正文内容。',
    '',
    '其它内容仍在折叠区外。',
    '',
    '> [!NOTE]',
    '>',
    '> 仍然是提示。',
  ].join('\n');
  const doc = render('examples', md);
  assert.equal(doc.html.match(/<details class="doc-accordion">/g)?.length, 3);
  assert.equal(doc.html.match(/\[accordion\]/g)?.length, 1);
  assert.match(doc.html, /<summary><span>子项 <code>API<\/code><\/span><\/summary>/);
  assert.match(doc.html, /<a href="#正文">正文链接<\/a>/);
  assert.doesNotMatch(doc.html, /href="javascript:|<script>/i);
  assert.match(doc.html, /<\/details>\s*<p>其它内容仍在折叠区外。<\/p>/);
  assert.match(doc.html, /<aside class="callout callout-note">/);
  assert.ok(doc.ids.has('正文'));
});

test('all audited accordion and complete-example counts are reproduced', () => {
  const accordions = {
    'changelog-py':1, guardrails:1, 'human-in-the-loop':1, messages:23, models:17,
    'mcp/index':1, 'middleware/built-in':29, 'middleware/custom':1, observability:0,
    'multi-agent/custom-workflow':1, 'multi-agent/handoffs':2, 'multi-agent/handoffs-customer-support':1,
    'multi-agent/skills-sql-assistant':5, 'multi-agent/subagents':1, 'sql-agent':1, 'test/evals':8,
    tools:1, 'voice-agent':2,
  };
  const examples = new Set(['quickstart', 'retrieval', 'multi-agent/handoffs-customer-support',
    'multi-agent/router-knowledge-base', 'multi-agent/subagents-personal-assistant']);
  for (const slug of new Set([...Object.keys(accordions), ...examples])) {
    const { html } = render(slug);
    assert.equal(html.match(/<details class="doc-accordion">/g)?.length ?? 0, accordions[slug] ?? 0, slug);
    assert.equal(html.match(/<details class="doc-example">/g)?.length ?? 0, Number(examples.has(slug)), slug);
    assert.doesNotMatch(html, /\[accordion\]/, slug);
  }
});

test('flattened disclosures keep source fences, document anchors and nesting', () => {
  const code = (marked, raw) => {
    const result = [];
    marked.walkTokens(marked.lexer(raw), token => {
      if (token.type === 'code') result.push([token.lang, token.text]);
    });
    return result;
  };
  const marked = new Marked({gfm:true});
  const checkAnchors = {
    messages:['ai-message-attributes', 'tool-message-attributes', 'content-block-reference', 'toolcall'],
    tools:['migrate-from-older-injection-patterns', 'previous-pattern', 'recommended-pattern'],
    guardrails:['内置-pii-类型和配置', 'human-in-the-loop'],
    'human-in-the-loop':['配置选项', 'conditional-interrupts'],
  };
  for (const [slug, ids] of Object.entries(checkAnchors)) {
    const markdown = load(slug);
    assert.deepEqual(code(marked, restoreFlattenedAccordions(markdown, slug)), code(marked, markdown), slug);
    const doc = render(slug, markdown);
    for (const id of ids) assert.ok(doc.ids.has(id), slug+'#'+id);
    if (slug === 'messages') {
      assert.match(doc.html, /<details class="doc-accordion"><summary><span>基本内容块<\/span><\/summary>[\s\S]*?<details class="doc-accordion"><summary><span><code>TextContentBlock<\/code><\/span><\/summary>/);
      assert.match(doc.html, /<aside class="callout callout-note">(?:(?!<\/aside>)[\s\S])*<details class="doc-accordion"><summary><span>示例：用 artifact 保存检索元数据<\/span><\/summary>/);
    }
  }
});

test('current observability guides keep routing anchors and expose tracer_session_name without the obsolete accordion', () => {
  for (const slug of ['observability', 'typescript/observability', 'sections/langgraph/observability']) {
    const doc = render(slug);
    assert.ok(doc.ids.has('select-an-agent-and-environment'), slug);
    assert.match(doc.html, /<code>tracer_session_name<\/code>/, slug);
    assert.match(doc.html, /#use-an-environment-project/, slug);
    assert.doesNotMatch(doc.html, /<code>LANGSMITH_PROJECT<\/code>/, slug);
  }
});
