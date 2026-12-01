import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { markdownToDocument, readFrontmatter } from '../src/markdown.mjs';
import { renderDocumentationTabs } from '../src/documentation-tabs.mjs';

const doc = async slug => {
  const [meta,raw] = readFrontmatter(await readFile(new URL('../content/'+slug+'.md',import.meta.url),'utf8'));
  return markdownToDocument(raw,{slug,source:meta.source},new Map()).html;
};
const count = (s,re) => [...s.matchAll(re)].length;
const preSlices = html => [...html.matchAll(/<pre\b[\s\S]*?<\/pre>/g)].map(match=>match[0]);
const localNumbers = html => [...html.matchAll(/ id="(doc-tabs-\d+-[^"]*)"/g)].map(match=>match[1]);
const copyButton = '<button data-copy-code>复制</button>';

test('adjacent exported tabs remove labels from prose, retain the content, and link ARIA IDs',()=>{
  const input=[
    '<p>说明</p>',
    '<blockquote>\n<p>[tab] OpenAI &amp; Azure\n后续文字</p>\n<p>更多正文</p>\n</blockquote>',
    '<blockquote>\n<p>[tab] Anthropic</p>\n<h3 id="保留">原有标题</h3>\n</blockquote>',
    '<p>公共说明</p>',
  ].join('\n');
  const output=renderDocumentationTabs(input,'fixture',{ids:new Set(['doc-tabs-1-tab-0','保留'])});
  assert.match(output,/aria-controls="doc-tabs-2-panel-0" aria-selected="true" tabindex="0"/);
  assert.match(output,/aria-controls="doc-tabs-2-panel-1" aria-selected="false" tabindex="-1"/);
  assert.match(output,/id="doc-tabs-2-panel-1" aria-labelledby="doc-tabs-2-tab-1"/);
  assert.match(output,/<p>后续文字<\/p>\s*<p>更多正文<\/p>/);
  assert.match(output,/<h3 id="保留">原有标题<\/h3>/);
  assert.match(output,/<\/section>\s*<p>公共说明<\/p>$/);
  assert.match(output,/>OpenAI &amp; Azure<\/button>/);
  assert.doesNotMatch(output,/\[tab\]/);
  assert.equal(new Set(localNumbers(output)).size,localNumbers(output).length);
});

test('real installation groups wrap exact highlighted code slices and retain copy controls',async()=>{
  const inPath=new URL('../content/install.md',import.meta.url);
  const [meta,raw]=readFrontmatter(await readFile(inPath,'utf8'));
  const source={source:meta.source};
  const before=markdownToDocument(raw,source,new Map()).html;
  const after=renderDocumentationTabs(before,'install',{copyCodeButton:copyButton});
  assert.equal(count(after,/<figure class="code-group"/g),2);
  assert.equal(count(after,/data-copy-code/g),2);
  assert.equal(count(after,/>pip<\/button>/g),2);
  assert.equal(count(after,/>uv<\/button>/g),2);
  assert.deepEqual(preSlices(after),preSlices(before));
});

test('knowledge base exposes all 25 original choices and keeps code snippets',async()=>{
  const html=await doc('knowledge-base');
  assert.equal(count(html,/<section class="doc-tabs"/g),2);
  assert.equal(count(html,/<figure class="code-group"/g),1);
  assert.match(html,/>模拟嵌入（Fake）<\/button>/);
  assert.match(html,/>PGVectorStore<\/button>/);
  assert.doesNotMatch(html,/\[tab\]/);
});

test('quickstart content tabs independently contain the nested Shell and .env code tabs',async()=>{
  const html=await doc('quickstart');
  assert.equal(count(html,/<section class="doc-tabs"/g),2);
  assert.equal(count(html,/<figure class="code-group"/g),14);
  assert.equal(count(html,/>Shell<\/button>/g),10);
  assert.equal(count(html,/>\.env<\/button>/g),10);
  assert.match(html,/<h2 id="set-up-api-keys">/);
  assert.match(html,/>其他供应商<\/button>/);
  assert.equal(new Set(localNumbers(html)).size,localNumbers(html).length);
});

test('Agents retains existing provider groups and adds the three interleaved package groups',async()=>{
  const html=await doc('agents');
  assert.equal(count(html,/<figure class="code-group"/g),18);
  assert.equal(count(html,/data-tab-provider="Google"/g),15);
  assert.equal(count(html,/>pip<\/button>/g),3);
  assert.equal(count(html,/>uv<\/button>/g),3);
});

test('TypeScript starter pages retain npm alternatives, providers, and nested environment examples',async()=>{
  const [overview,install,quickstart,tools] = await Promise.all(['overview','install','quickstart','tools'].map(s=>doc('typescript/'+s)));
  assert.equal(count(overview,/data-tab-provider=/g),9);
  assert.equal(count(install,/data-tab-sync="package-ts"/g),2);
  assert.equal(count(quickstart,/data-tab-sync="package-ts"/g),2);
  assert.equal(count(quickstart,/data-tab-sync="provider"/g),2);
  assert.equal(count(quickstart,/>Shell<\/button>/g),10);
  assert.equal(count(quickstart,/>\.env<\/button>/g),10);
  assert.equal(count(tools,/<section class="doc-tabs"/g),2);
  assert.doesNotMatch(tools,/\[tab\]/);
});
