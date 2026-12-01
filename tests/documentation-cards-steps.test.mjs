import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { markdownToDocument, readFrontmatter } from '../src/markdown.mjs';
import { restoreDocumentationCardsAndSteps } from '../src/documentation-card-step-mapping.mjs';

const official = slug => 'https://docs.langchain.com/oss/python/langchain/'+slug;
const page = slug => ({slug,source:official(slug)});
const content = async slug => readFrontmatter(await readFile(new URL('../content/'+slug+'.md',import.meta.url),'utf8'))[1];
const routes = new Map(['overview','agents','models','test/unit-testing','test/integration-testing','test/evals',
  'multi-agent/router','multi-agent/router-knowledge-base'].map(slug=>['/oss/python/langchain/'+slug,{slug}]));

test('official card grouping and all 24 numbered steps are reconstructed across the translated inventory', async () => {
  const expected = new Map(Object.entries({
    overview:[4,1], agents:[3,2], models:[3,0], tools:[6,0], 'short-term-memory':[5,1], streaming:[2,0],
    'middleware/overview':[5,1], 'middleware/built-in':[3,1], 'middleware/custom':[4,2],
    'frontend/overview':[14,5], 'frontend/generative-ui-overview':[3,1], 'frontend/integrations/overview':[4,1],
    guardrails:[2,1], 'context-engineering':[7,2], 'mcp/index':[4,1], 'mcp/tools':[3,0],
    'multi-agent/subagents':[2,0], 'multi-agent/handoffs':[1,0], 'multi-agent/skills':[1,0],
    'multi-agent/router':[1,0], 'multi-agent/custom-workflow':[1,0], retrieval:[10,2],
    'long-term-memory':[4,0], 'test/index':[3,1],
    quickstart:[0,0,6,1], philosophy:[0,0,2,1], deploy:[0,0,4,1], 'deep-agent-from-scratch':[0,0,3,1], 'sql-agent':[0,0,9,2],
  }));
  for (const [slug,[cards,grids,steps=0,stepGroups=0]] of expected) {
    const markdown = await content(slug);
    const transformed = restoreDocumentationCardsAndSteps(markdown,slug);
    assert.equal((transformed.match(/^<Card /gm)||[]).length,cards,slug+' cards');
    assert.equal((transformed.match(/^<CardGroup /gm)||[]).length,grids,slug+' card groups');
    assert.equal((transformed.match(/^<Step /gm)||[]).length,steps,slug+' steps');
    assert.equal((transformed.match(/^<Steps>/gm)||[]).length,stepGroups,slug+' step groups');
    assert.doesNotMatch(transformed, /^> \[card\]/m,slug+' visible placeholder');
    assert.equal(restoreDocumentationCardsAndSteps(transformed,slug),transformed,slug+' repeated restoration');
  }
});

test('overview cards preserve translated copy, inline API identifiers, and localized destinations', async () => {
  const doc=markdownToDocument(await content('overview'),page('overview'),routes);
  assert.match(doc.html, /doc-card-group--cols-2/);
  assert.match(doc.html, /class="doc-card" href="\/docs\/models\/"/);
  assert.match(doc.html, /class="doc-card" href="\/docs\/agents\/"/);
  assert.match(doc.html, /<code>create_agent<\/code>/);
  assert.match(doc.html, /class="doc-card-cta" aria-hidden="true">了解更多/);
  assert.ok(doc.ids.has('core-benefits'));
});

test('cards with multiple destinations have valid independent links and keep legacy article anchors', async () => {
  const slug='multi-agent/custom-workflow';
  const doc=markdownToDocument(await content(slug),page(slug),routes);
  assert.match(doc.html, /<div class="doc-card">/);
  assert.match(doc.html, /<a class="doc-card-primary" href="\/docs\/multi-agent\/router-knowledge-base\/"/);
  assert.match(doc.html, /<a href="\/docs\/multi-agent\/router\/">Router（路由器）模式<\/a>/);
  assert.doesNotMatch(doc.html, /\[card\]/);

  const articles=markdownToDocument(await content('test/index'),page('test/index'),routes);
  assert.match(articles.html, /doc-card-group--cols-1/);
  for (const id of ['单元测试-unit-testing','集成测试-integration-testing','评估-evals']) {
    assert.ok(articles.ids.has(id));
    assert.ok(articles.toc.some(h=>h.id===id));
    assert.match(articles.html,new RegExp('href="#'+encodeURIComponent(id)+'" class="heading-anchor"'));
  }
});

test('steps preserve nested link and code structures and ignore markers inside code fences', async () => {
  const slug='deep-agent-from-scratch';
  const doc=markdownToDocument(await content(slug),page(slug),routes);
  assert.equal((doc.html.match(/class="doc-step"/g)||[]).length,3);
  assert.match(doc.html, /<ol class="doc-steps" role="list">/);
  assert.match(doc.html, /class="doc-step-number" aria-hidden="true">3<\/span>/);
  assert.match(doc.html, /class="doc-step-title">配置 LangSmith API 密钥<\/p>/);
  assert.match(doc.html, /<h2 id="build-the-agent"/);

  const raw='<Steps>\n<Step title="A & B">\n\n```text\n</Step>\n</Steps>\n```\n\n正文\n</Step>\n</Steps>\n';
  const sample=markdownToDocument(raw,page('sample'),routes);
  assert.match(sample.html, /class="doc-step-title">A &amp; B<\/p>/);
  assert.match(sample.html, /&lt;\/Step&gt;\n&lt;\/Steps&gt;/);
  assert.match(sample.html, /<p>正文<\/p>/);

  const fake='> [card] [教程](/oss/python/langchain/multi-agent/router-knowledge-base)\n>\n> 正文';
  const fenced='```text\n'+fake+'\n```\n';
  assert.equal(restoreDocumentationCardsAndSteps(fenced,'multi-agent/router'),fenced);
});
