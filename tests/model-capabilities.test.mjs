import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { markdownToDocument, readFrontmatter } from '../src/markdown.mjs';

const page = {slug:'models',source:'https://docs.langchain.com/oss/python/langchain/models'};
const routes = new Map([
  ['/oss/python/langchain/agents',{slug:'agents'}],
  ['/oss/python/integrations/providers/overview',{route:'/sections/integrations/'}],
]);

test('Models intro adds only decorative icons to the four original linked capabilities', async () => {
  const [,markdown] = readFrontmatter(await readFile(new URL('../content/models.md',import.meta.url),'utf8'));
  const {html,ids} = markdownToDocument(markdown,page,routes);
  const list = /<ul class="model-capabilities" role="list">([^]*?)<\/ul>/.exec(html)?.[1];
  assert.ok(list);
  const items = [...list.matchAll(/<li><svg class="model-capability-icon"[^>]*aria-hidden="true" focusable="false"><path d="[^"]+"\/>(?:<path d="[^"]+"\/>)*<\/svg><a href="#([^"]+)">([^<]+)<\/a>/g)];
  assert.deepEqual(items.map(([,href,label])=>[href,label]),[
    ['tool-calling','工具调用（tool calling）'],
    ['structured-output','结构化输出（structured output）'],
    ['multimodal','多模态（multimodality）'],
    ['reasoning','推理（reasoning）'],
  ]);
  assert.ok(items.every(([,href])=>ids.has(href)));
  assert.match(html, /模型是<a href="\/docs\/agents\/">智能体<\/a>的推理核心/);
  assert.doesNotMatch(markdownToDocument(markdown,{...page,slug:'other'},routes).html, /model-capabilities/);
});

test('Models key method cards keep all destinations and the adjacent neutral Info keeps the localized text', async () => {
  const [,markdown] = readFrontmatter(await readFile(new URL('../content/models.md',import.meta.url),'utf8'));
  const {html,ids} = markdownToDocument(markdown,page,routes);
  const section = /<h3 id="key-methods">([^]*?)<h2 id="parameters">/.exec(html)?.[1];
  assert.ok(section);
  const cards = [...section.matchAll(/<a class="doc-card doc-card--horizontal" href="#([^"]+)"><span class="doc-card-arrow"><svg width="12"[^]*?<span class="doc-card-text"><strong class="doc-card-title"><code>([^<]+)<\/code>/g)];
  assert.deepEqual(cards.map(([,href,method])=>[href,method]),[['invoke','invoke'],['stream','stream'],['batch','batch']]);
  assert.ok(cards.every(([,href])=>ids.has(href)));
  assert.match(section, /<aside class="callout callout-info">/);
  assert.match(section, /<div class="callout-content"><p>除聊天模型外，LangChain 也支持嵌入模型（embedding model）和向量存储等相关技术。详见<a href="\/sections\/integrations\/">集成目录<\/a>。<\/p>/);
  assert.doesNotMatch(section, /callout-label/);
  assert.match(html, /class="callout callout-tip"[^]*?class="callout-label">提示/);
});
