import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { Marked } from 'marked';
import { markdownToDocument, readFrontmatter } from '../src/markdown.mjs';
import { adjustDiagramView } from '../src/documentation-diagrams.js';

const root = new URL('../', import.meta.url);
const read = name => readFileSync(new URL(name, root), 'utf8');
const manifest = JSON.parse(read('data/documentation-diagrams.json'));
const labels = JSON.parse(read('data/documentation-diagram-labels.json'));
const decodeHTML = value => value.replace(/<[^>]+>/g,'').replace(/&(?:amp|lt|gt|quot|#39);/g, entity => ({
  '&amp;':'&', '&lt;':'<', '&gt;':'>', '&quot;':'"', '&#39;':"'",
})[entity]);

function originalMermaid(markdown) {
  const code = [];
  const parser = new Marked({gfm:true});
  parser.walkTokens(parser.lexer(markdown), token => {
    if (token.type === 'code' && /^mermaid(?:\s|$)/.test(token.lang || '')) code.push(token.text);
  });
  return code;
}

const render = (slug, markdown) => markdownToDocument(markdown,{slug,source:`https://docs.langchain.com/oss/python/langchain/${slug}`},new Map());
const foldedMermaid = html => [...html.matchAll(/<details class="doc-diagram-source">(?:(?!<\/details>)[\s\S])*?<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/g)].map(match => decodeHTML(match[1]));

test('audited Mermaid snippets have an inline local image and retain their original copyable source', () => {
  const counts = new Map();
  for (const id of Object.keys(labels)) {
    const slug = id.slice(0, id.lastIndexOf('/'));
    counts.set(slug, (counts.get(slug) || 0) + 1);
  }
  const pythonGuide = slug => !/^(?:sections|typescript)\//.test(slug);
  assert.equal([...counts.keys()].filter(pythonGuide).length,17);
  assert.equal(Object.keys(labels).filter(pythonGuide).length,28);
  for (const [slug,count] of counts) {
    const [,markdown] = readFrontmatter(read(`content/${slug}.md`));
    const {html,assets} = render(slug, markdown);
    assert.equal((html.match(/<figure class="doc-diagram">/g)||[]).length,count,slug);
    assert.equal((html.match(/<details class="doc-diagram-source">/g)||[]).length,count,slug);
    assert.deepEqual(foldedMermaid(html), originalMermaid(markdown),slug);
    for (const item of Object.values(manifest[slug])) {
      assert.ok(assets.has(item.src) && assets.has(item.darkSrc),slug);
      assert.match(item.alt,/\p{Script=Han}/u,slug);
      assert.ok(html.includes(item.alt),slug);
    }
  }
});

test('diagram assets are scriptless, local SVGs without remote fetches or HTML labels', () => {
  const all = Object.values(manifest).flatMap(Object.values);
  const variants=all.flatMap(({src,darkSrc,width,height})=>[
    {src,width,height},{src:darkSrc,width,height},
  ]);
  const files = new Set(variants.map(variant=>variant.src));
  assert.equal(files.size,readdirSync(new URL('assets/diagrams/mermaid/',root)).length);
  assert.equal([...files].filter(src=>!src.includes('/sections-')&&!src.includes('/typescript-')).length,54);
  const tags = new Set(['svg','defs','g','rect','line','path','circle','polygon','marker','symbol','text','tspan']);
  for (const {src,width,height} of variants) {
    assert.match(src,/^\/assets\/diagrams\/mermaid\/[a-z0-9-]+\.svg$/);
    assert.ok(width>0 && height>0 && Number.isSafeInteger(width) && Number.isSafeInteger(height));
    const svg=read(src.slice(1));
    assert.ok(svg.startsWith('<svg ') && svg.includes('<text'));
    assert.match(svg,new RegExp(`width="${width}" height="${height}"`));
    for (const match of svg.matchAll(/<\/?([\w:-]+)\b/g)) assert.ok(tags.has(match[1]),`${src}: ${match[0]}`);
    assert.doesNotMatch(svg,/<[!?]|(?:\s(?:[\w-]+:)?(?:href|src|on[a-z]+)\s*=)|@import\b|javascript:|(?:https?:)?\/\/(?!www\.w3\.org\/)/i,src);
    for (const [,ref] of svg.matchAll(/url\(([^)]*)\)/gi)) assert.match(ref.trim(),/^#[\w-]+$/,src);
  }
});

test('Models shows bilingual labels and intact calls in both local theme variants', () => {
  const [sequence]=Object.values(manifest.models);
  const box = svg => /viewBox="([^"]+)"/.exec(svg)?.[1];
  const light=read(sequence.src.slice(1));
  const dark=read(sequence.darkSrc.slice(1));
  assert.equal(box(dark),box(light));
  assert.match(dark,/<rect[^>]*fill="#161F34"[^>]*class="actor actor-top"/);
  assert.doesNotMatch(light,/<rect[^>]*fill="#161F34"[^>]*class="actor actor-top"/);
  for (const svg of [light,dark]) {
    for (const label of [
      '用户', 'User', '模型', 'Model', '工具', 'Tools',
      '旧金山和纽约的天气怎么样？', `"What's the weather in SF and NYC?"`,
      '分析请求，判断需要哪些工具', 'Analyze request &amp; decide tools needed',
      '并行调用工具 / Parallel Tool Calls', '执行工具 / Tool Execution',
      '旧金山天气数据 / SF weather data', '纽约天气数据 / NYC weather data',
      '汇总结果并生成回复', 'Process results &amp; generate response',
      '旧金山晴，72°F；纽约多云，68°F。', '"SF: 72°F sunny, NYC: 68°F cloudy"',
    ]) assert.ok(svg.includes(label) || svg.includes(label.replaceAll('"','&quot;')),label);
    for (const city of ['San Francisco','New York']) {
      assert.ok(svg.includes(`get_weather("${city}")`) || svg.includes(`get_weather(&quot;${city}&quot;)`),city);
    }
  }
});

test('TypeScript reuses only the byte-identical registered diagrams and adds bilingual retrieval visuals', () => {
  const [, original]=readFrontmatter(read('content/component-architecture.md'));
  const same=render('typescript/component-architecture',original);
  assert.deepEqual(foldedMermaid(same.html),originalMermaid(original));
  const changed=render('typescript/component-architecture',original.replace('Text input','Changed text input'));
  assert.equal(foldedMermaid(changed.html).length,foldedMermaid(same.html).length-1);
  const retrieval=Object.values(manifest['typescript/retrieval']);
  assert.equal(retrieval.length,4);
  for (const item of retrieval) for (const path of [item.src,item.darkSrc]) {
    const svg=read(path.slice(1));
    const text=[...svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(match=>decodeHTML(match[1])).join(' ');
    assert.match(text,/\p{Script=Han}/u);
    assert.match(text,/[A-Za-z]/);
  }
});

test('viewer provides eight named buttons and defers interaction to local JavaScript', () => {
  const [,markdown]=readFrontmatter(read('content/models.md'));
  const {html}=render('models',markdown);
  const controls=/<div class="doc-diagram-controls" role="group" aria-label="[^"]+" hidden>([\s\S]+?)<\/div>/.exec(html)?.[1];
  assert.ok(controls);
  assert.deepEqual(
    [...controls.matchAll(/<button type="button" data-diagram-action="([^"]+)" title="[^"]+" aria-label="[^"]+"/g)].map(match=>match[1]),
    ['expand','up','zoom-in','left','reset','right','down','zoom-out'],
  );
  assert.match(html,/<dialog class="doc-diagram-dialog" aria-label="[^"]+"><\/dialog>/);
  assert.match(read('src/app.js'),/initializeDocumentationDiagrams\(\)/);
  assert.match(read('build.mjs'),/'documentation-diagrams\.js'/);
});

test('viewer transform pans, anchors zoom at the cursor, and bounds repeated movement', () => {
  const start={zoom:1,x:0,y:0};
  assert.deepEqual(adjustDiagramView(start,{dx:.1,dy:-.2}),{zoom:1,x:.1,y:-.2});
  const zoomed=adjustDiagramView(start,{scale:2,anchorX:.25,anchorY:-.25});
  assert.deepEqual(zoomed,{zoom:2,x:-.25,y:.25});
  assert.deepEqual(adjustDiagramView(zoomed,{scale:.5,anchorX:.25,anchorY:-.25}),start);
  assert.equal(adjustDiagramView(start,{scale:.05}).zoom,.5);
  assert.equal(adjustDiagramView(start,{scale:100}).zoom,8);
  const extreme=adjustDiagramView(start,{dx:100,dy:-100},{widthFraction:.25,heightFraction:.25});
  assert.equal(extreme.x,.48);
  assert.equal(extreme.y,-.48);
});

test('unknown sources fall back to original code and four translated retrieval graphics remain unchanged', () => {
  const [, markdown] = readFrontmatter(read('content/retrieval.md'));
  const retrieval=render('retrieval',markdown);
  assert.doesNotMatch(retrieval.html,/doc-diagram|assets\/diagrams\/mermaid\//);
  assert.equal([...retrieval.assets].filter(path=>/^\/assets\/diagrams\/(?:rag-|retrieval-pipeline)/.test(path)).length,4);
  assert.equal((retrieval.html.match(/<summary>查看 Mermaid 源码<\/summary>/g)||[]).length,4);
  const doc=render('component-architecture','```mermaid\ngraph TD\nA[Unknown] --> B[Unreviewed]\n```');
  assert.doesNotMatch(doc.html,/doc-diagram|assets\/diagrams\/mermaid\//);
  const original=/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/.exec(doc.html)?.[1];
  assert.ok(original);
  assert.equal(decodeHTML(original),'graph TD\nA[Unknown] --> B[Unreviewed]');
});
