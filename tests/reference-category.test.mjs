import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { markdownToDocument, readFrontmatter } from '../src/markdown.mjs';
import { referenceCategory, referenceCategoryAnchorIds } from '../src/reference-category.mjs';

const upstream = 'https://reference.langchain.com/python/langchain/agents/middleware/';
const legacyStateSchemaBookmark = 'langchain.agents.middleware.AgentMiddleware.state_schema';
const expected = {
  'section-classes': [
    'summarization/SummarizationMiddleware',
    'human_in_the_loop/HumanInTheLoopMiddleware',
    'model_call_limit/ModelCallLimitMiddleware',
    'tool_call_limit/ToolCallLimitMiddleware',
    'model_fallback/ModelFallbackMiddleware',
    'pii/PIIMiddleware',
    'todo/TodoListMiddleware',
    'tool_selection/LLMToolSelectorMiddleware',
    'tool_retry/ToolRetryMiddleware',
    'tool_emulator/LLMToolEmulator',
    'context_editing/ContextEditingMiddleware',
    'shell_tool/ShellToolMiddleware',
    'file_search/FilesystemFileSearchMiddleware',
    'types/AgentMiddleware',
    'types/AgentState',
    'types/ModelRequest',
    'types/ModelResponse',
    'context_editing/ClearToolUsesEdit',
    'human_in_the_loop/InterruptOnConfig',
  ],
  'section-functions': [
    'types/before_agent', 'types/before_model', 'types/after_model', 'types/after_agent',
    'types/wrap_model_call', 'types/wrap_tool_call', 'types/dynamic_prompt', 'types/hook_config',
  ],
  'section-types': ['summarization/ContextSize'],
  'section-constants': ['summarization/ContextFraction', 'summarization/ContextTokens', 'summarization/ContextMessages'],
};

const [meta,rawBody] = readFrontmatter(await readFile(new URL('../content/reference/langchain/middleware.md',import.meta.url),'utf8'));
const page = {
  slug:'langchain/middleware',
  title:meta.title,
  rawBody,
  doc:markdownToDocument(rawBody, {slug:'reference/python/langchain/middleware',source:meta.source}, new Map()),
};
const language = {id:'python', label:'Python', home:'/reference/', bySlug:new Map([['langchain',{url:'/reference/langchain/'}]])};

test('middleware is the rendered category only at its canonical Python route', () => {
  assert.equal(meta.source,'https://reference.langchain.com/python/langchain/middleware');
  assert.equal(meta.status,'translated');
  assert.equal(referenceCategory({...page,slug:'langchain/agents/middleware'},language),null);
  assert.equal(referenceCategory(page,{...language,id:'javascript'}),null);
  assert.deepEqual(referenceCategoryAnchorIds({...page,slug:'langchain/agents/middleware'},language),[]);
  assert.deepEqual(referenceCategoryAnchorIds(page,language),['section-overview',...Object.keys(expected),legacyStateSchemaBookmark]);
  const category=referenceCategory(page,language);
  assert.equal(category.title,'中间件');
  assert.deepEqual(category.breadcrumbs, [{label:'Python',href:'/reference/'},{label:'langchain',href:'/reference/langchain/'},{label:'中间件'}]);
  assert.deepEqual(category.toc.map(({id,title,count})=>[id,title,count]), [
    ['section-overview','概览',undefined], ['section-classes','类',19], ['section-functions','函数',8],
    ['section-types','类型',1], ['section-constants','常量',3],
  ]);
});

test('official rendered card links are in order and translated routes are preferred', () => {
  const publishedSource=upstream+'summarization/SummarizationMiddleware';
  const publishedTarget='/reference/langchain/agents/middleware/summarization/SummarizationMiddleware/';
  const reference={routes:new Map([[publishedSource,publishedTarget]])};
  const category=referenceCategory(page,language,reference,(source, ref)=>ref.routes.get(source));
  for(const [id,order] of Object.entries(expected)) {
    const group=category.html.match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`))?.[0];
    assert.ok(group,id);
    const actual=[...group.matchAll(/<a class="ref-category-card" href="([^"]+)">/gu)].map(match=>match[1]);
    assert.deepEqual(actual,order.map(member=>upstream+member===publishedSource?publishedTarget:upstream+member),id);
  }
  assert.doesNotMatch(category.html,/StructuredOutputError|configure_trace_policy|相关中文条目/);
  assert.match(category.markdown, /\[\x60SummarizationMiddleware\x60\]\(https:\/\/reference\.langchain\.com\//u);
});

test('overview has the Chinese guide and all four tables with the published rows', () => {
  const category=referenceCategory(page,language);
  const overview=category.html.split('<section id="section-classes"')[0];
  assert.match(overview, /<a href="\/docs\/middleware\/overview\/">中间件指南<\/a>/u);
  assert.doesNotMatch(overview, /<h2[^>]*>概览/u);
  assert.deepEqual([...page.doc.ids], ['middleware-classes','decorators','types-and-utilities']);
  const bodies=[...overview.matchAll(/<tbody>([\s\S]*?)<\/tbody>/gu)].map(match=>match[1]);
  assert.deepEqual(bodies.map(body=>[...body.matchAll(/<tr>/gu)].length),[14,8,5,4]);
  const tableLinks=bodies.map(body=>[...body.matchAll(/href="([^"]+)"/gu)].map(match=>match[1].slice(upstream.length)));
  assert.deepEqual(tableLinks, [
    expected['section-classes'].slice(0,14), expected['section-functions'],
    expected['section-classes'].slice(14), [...expected['section-types'],...expected['section-constants']],
  ]);
  assert.match(category.markdown, /## 中间件类/u);
  assert.match(category.markdown, /## 常量/u);
});

test('old Middleware state_schema bookmarks land on the unchanged AgentMiddleware card', () => {
  const classPath=upstream+'types/AgentMiddleware';
  const localPath='/reference/python/langchain/agents/middleware/types/AgentMiddleware/';
  const category=referenceCategory(page,language,undefined,source=>source===classPath ? localPath : null);
  const cards=[...category.html.matchAll(/<a class="ref-category-card" href="([^"]+)">([\s\S]*?)<\/a>/gu)];
  assert.equal(cards.length,31);
  assert.deepEqual(cards.filter(card=>card[2].includes('id="'+legacyStateSchemaBookmark+'"')).map(card=>card[1]),[localPath]);
  assert.ok(cards.find(card=>card[1]===localPath)[2].includes('<h3 id="'+legacyStateSchemaBookmark+'"><code>AgentMiddleware</code></h3>'));
  assert.ok(!category.toc.some(item=>item.id===legacyStateSchemaBookmark));
});
