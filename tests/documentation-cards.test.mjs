import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { markdownToDocument, readFrontmatter } from '../src/markdown.mjs';

const source = 'https://docs.langchain.com/oss/python/langchain/agents';
const page = {slug:'agents',source};
const routes = new Map(['overview','built-in','custom'].map(slug => [`/oss/python/langchain/middleware/${slug}`, {slug:`middleware/${slug}`}]));

test('Agents renders the two official card grids and retains all nine localized link targets', async () => {
  const [, body] = readFrontmatter(await readFile(new URL('../content/agents.md', import.meta.url), 'utf8'));
  const doc = markdownToDocument(body,page,routes);
  const groups = [...doc.html.matchAll(/<div class="doc-card-group doc-card-group--cols-(\d+)">(.*?)<\/div>/g)];
  assert.deepEqual(groups.map(g => g[1]), ['2','3']);
  const links = group => [...group[2].matchAll(/class="doc-card" href="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(links(groups[0]), [
    '#execution-environment','#context-management','#planning-and-delegation',
    '#fault-tolerance','#guardrails','#steering',
  ]);
  assert.ok(links(groups[0]).every(href => doc.ids.has(href.slice(1))));
  assert.deepEqual(links(groups[1]), ['/docs/middleware/overview/','/docs/middleware/built-in/','/docs/middleware/custom/']);
  assert.equal(groups[0][2].match(/class="doc-card-icon"/g).length,6);
  assert.equal(groups[1][2].match(/class="doc-card-arrow"/g).length,3);
  assert.match(groups[0][2], /执行环境.+工具、文件系统、沙箱和代码执行。/);
  assert.match(groups[1][2], /自定义中间件.+编写自己的钩子，用于处理业务逻辑、清除个人可识别信息等。/);
  assert.ok(doc.assets.has('/assets/diagrams/agent_harness_capabilities.zh.svg'));
});

test('Card rendering treats its content as text, respects URL policy, and does not parse fenced examples', () => {
  const raw = [
    '<CardGroup cols={2}>',
    '  <Card title="测试 & 说明" icon="constructor" href="javascript:alert(1)">',
    '    <script>alert(1)</script>',
    '  </Card>',
    '</CardGroup>',
  ].join('\n');
  const doc = markdownToDocument(raw+'\n\n```text\n'+raw+'\n```\n',page,routes);
  assert.equal(doc.html.match(/class="doc-card-group /g).length,1);
  assert.match(doc.html, /<div class="doc-card"><strong class="doc-card-title">测试 &amp; 说明<\/strong>/);
  assert.match(doc.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(doc.html, /href="javascript:|<script>|class="doc-card-icon"/);
});
