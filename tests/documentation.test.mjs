import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { markdownToDocument, canonicalPath, readFrontmatter } from '../src/markdown.mjs';
import { renderCodeBlock, renderSyntaxStyles } from '../src/syntax.mjs';
import { hrefPage } from '../src/template.mjs';

const decode = value => value.replace(/&(?:amp|quot|lt|gt|#39);/g, token => ({
  '&amp;':'&','&quot;':'"','&lt;':'<','&gt;':'>','&#39;':"'"
})[token]);
const snippetText = value => decode(value.replace(/<[^>]*>/g,''));

test('inventory contains 71 unique source entries', () => {
  const manifest = JSON.parse(fs.readFileSync(new URL('../data/inventory.json', import.meta.url)));
  assert.equal(manifest.pages.length, 71);
  assert.equal(new Set(manifest.pages.map(page => page.slug)).size, 71);
  assert.ok(manifest.pages.every(page => new URL(page.source).hostname === 'docs.langchain.com'));
});
test('document links keep upstream anchor identifiers and map inside the mirror', () => {
  const page = { source: 'https://docs.langchain.com/oss/python/langchain/agents', slug: 'agents' };
  const tools = { source: 'https://docs.langchain.com/oss/python/langchain/tools', slug: 'tools' };
  const src = new Map([[canonicalPath(new URL(tools.source).pathname), tools]]);
  const doc = markdownToDocument('# Agent\n\n## 模型 {#models}\n\n[工具](/oss/python/langchain/tools.md#tool-calling)\n', page, src);
  assert.ok(doc.ids.has('models'));
  assert.equal(doc.toc[0].id, 'models');
  assert.match(doc.html, new RegExp(hrefPage(tools) + '#tool-calling'));
});
test('official TypeScript package and voice chapter anchors are emitted as escaped attributes', () => {
  const page = { source:'https://docs.langchain.com/oss/javascript/langchain/voice-agent',slug:'typescript/voice-agent' };
  const voice = '1-stt->-agent->-tts-architecture-the-“sandwich”';
  const pkg = '@langchain/core-v1-4-0';
  const doc = markdownToDocument('# 示例\n\n## 语音 {#'+voice+'}\n\n## 版本 {#'+pkg+'}',page,new Map());
  assert.deepEqual(doc.toc.map(h=>h.id),[voice,pkg]);
  assert.ok(doc.html.includes('id="1-stt-&gt;-agent-&gt;-tts-architecture-the-“sandwich”"'));
  assert.ok(doc.html.includes('href="#'+encodeURIComponent(pkg)+'"'));
});
test('HTML and link handling discard executable payloads and preserve the code example', () => {
  const [meta, md] = readFrontmatter('---\nstatus: translated\n---\n# 示例\n\n<script>alert(1)</script>\n\n[危险](javascript:alert%281%29)\n\n```python\nprint("A & B")\n```');
  const doc = markdownToDocument(md,{source:'https://docs.langchain.com/oss/python/langchain/overview',slug:'overview'},new Map());
  assert.equal(meta.status, 'translated');
  assert.doesNotMatch(doc.html, /<script|href="javascript:/i);
  assert.match(doc.html, /data-copy-code/);
  assert.match(doc.html, /A &amp; B/);
});

test('Agents provider examples have accessible tabs and every code block retains exact source text', async ()=>{
  const raw=await fs.promises.readFile(new URL('../content/agents.md',import.meta.url),'utf8');
  const [,body]=readFrontmatter(raw);
  const doc=markdownToDocument(body,{source:'https://docs.langchain.com/oss/python/langchain/agents'},new Map());
  assert.match(doc.html,/class="callout callout-note"/);
  assert.match(doc.html,/class="callout callout-tip"/);
  assert.match(doc.html,/role="tablist" aria-label="模型提供商"/);
  assert.match(doc.html,/role="tabpanel" aria-labelledby="providers-1-tab-1" hidden/);
  const rendered=[...doc.html.matchAll(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/g)].map(match=>snippetText(match[1]));
  const unquoted=body.replace(/^> ?/gm,'');
  const expected=[...unquoted.matchAll(/^\x60{3}[^\n]*\n([\s\S]*?)\n\x60{3}\s*$/gm)].map(match=>match[1]);
  assert.deepEqual(rendered,expected);
});

test('the Agents streaming example uses the official light and dark token colors', async () => {
  const raw=await fs.promises.readFile(new URL('../content/agents.md',import.meta.url),'utf8');
  const [,body]=readFrontmatter(raw);
  const doc=markdownToDocument(body,{source:'https://docs.langchain.com/oss/python/langchain/agents'},new Map());
  const figure=[...doc.html.matchAll(/<figure class="code-block">[\s\S]*?<\/figure>/g)]
    .map(match=>match[0]).find(value=>value.includes('Each snapshot contains the full state at that point'));
  assert.ok(figure);
  assert.match(figure, /^<figure class="code-block"><button[^>]+data-copy-code/);
  assert.doesNotMatch(figure, /<figcaption>/);
  const styles = new Map([...renderSyntaxStyles().matchAll(/\.shiki \.(s[0-9a-f]{10})\{([^}]+)\}/g)]
    .map(([, name, style]) => [name, style]));
  const span=(token,light,dark) => {
    const candidates=[...figure.matchAll(/<span class="(s[0-9a-f]{10})">([^<]*)<\/span>/g)];
    assert.ok(candidates.some(([,name,content])=>decode(content).trim()===token.trim()
      && styles.get(name)?.includes('--shiki-light:'+light)
      && styles.get(name)?.includes('--shiki-dark:'+dark)), token);
  };
  span('from', '#8839EF', '#CBA6F7'); // keyword
  span('stream_events', '#1E66F5', '#89B4FA'); // method
  span('=', '#179299', '#94E2D5'); // operator
  span('.', '#7C7F93', '#9399B2'); // punctuation
  span('version', '#E64553', '#EBA0AC'); // keyword argument
  span('isinstance', '#FE640B', '#FAB387'); // builtin
  span('"User: ', '#40A02B', '#A6E3A1'); // string
  span('{', '#EA76CB', '#F5C2E7'); // f-string interpolation
  span('latest_message', '#4C4F69', '#CDD6F4'); // identifier inside f-string
});

test('titled fences keep their title; other languages and plain output keep all their text', () => {
  const code='\n\t# comment\n\tprintf "<tag> & literal"  \n\n';
  const doc=markdownToDocument(['```bash icon="terminal" title="Install & run"','echo ok','```','', '```python wrap expandable','print(1)','```'].join('\n'), {}, new Map());
  assert.match(doc.html, /<figcaption><span>Install &amp; run<\/span>/);
  assert.equal((doc.html.match(/<figcaption>/g)||[]).length, 1);
  for (const lang of ['sh', 'tsx', 'json', 'svelte', 'toml', 'yaml']) {
    const block=renderCodeBlock(code, lang);
    assert.match(block, /<span class="s[0-9a-f]{10}">/);
    assert.doesNotMatch(block, /style=/);
    for (const [,name] of block.matchAll(/class="(s[0-9a-f]{10})"/g)) {
      assert.ok(renderSyntaxStyles().includes(`.shiki .${name}{`), name);
    }
    assert.equal(snippetText(block), code);
  }
  for (const lang of ['text', 'txt', 'made-up-language', '']) {
    const block=renderCodeBlock(code, lang);
    assert.doesNotMatch(block, /class="shiki"|<tag>/);
    assert.equal(snippetText(block), code);
  }
});
