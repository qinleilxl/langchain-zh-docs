import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { SECTION_HUBS } from '../src/section-hubs.mjs';

const project = fileURLToPath(new URL('../', import.meta.url));
const exec = promisify(execFile);
const prose = '以下内容解释如何构建工作流并检查状态持久化和人工审核流程。';
const fence = code => '\n\n```python\n'+code+'\n```\n';
const tokenClasses = html => new Set([...html.matchAll(/<span class="(s[0-9a-f]{10})">/g)].map(match => match[1]));
const legacyHref = '<link rel="stylesheet" href="/assets/styles.css">';

test('release HTML matches fingerprinted syntax CSS even with a cached legacy stylesheet', async t => {
  const fixture = await fs.mkdtemp(path.join(os.tmpdir(),'langchain-syntax-release-'));
  t.after(() => fs.rm(fixture,{recursive:true,force:true}));
  await fs.cp(path.join(project,'src'),path.join(fixture,'src'),{recursive:true});
  await fs.symlink(path.join(project,'node_modules'),path.join(fixture,'node_modules'),'junction');
  for (const file of ['build.mjs',...(await fs.readdir(project)).filter(name => name.startsWith('LICENSE.'))])
    await fs.copyFile(path.join(project,file),path.join(fixture,file));

  async function put(relative,text) {
    const file = path.join(fixture,relative);
    await fs.mkdir(path.dirname(file),{recursive:true});
    await fs.writeFile(file,text);
  }
  const json = (relative,value) => put(relative,JSON.stringify(value));
  await json('data/documentation-code-groups.json',{});
  await json('data/documentation-diagrams.json',{});
  // Release enforces 71 LangChain guides. Use cheap synthetic pages, not deployed content.
  const pages = Array.from({length:71}, (_,i) => {
    const slug = i===0 ? 'overview' : 'fixture-'+i;
    return {slug,title:'Guide',titleZh:'实用指南',source:'https://docs.langchain.com/oss/python/langchain/'+slug};
  });
  const article = source => '---\nstatus: translated\ntitle: Guide\ntitleZh: 实用指南\nsource: '+source+'\n---\n# 实用指南\n\n'+prose;
  await json('data/inventory.json',{sections:[{title:'文档',pages}]});
  await Promise.all(pages.map(page => put('content/'+page.slug+'.md',article(page.source)+(page.slug==='overview'?fence('# guide comment'):'\n'))));

  const tsOverview = 'https://docs.langchain.com/oss/javascript/langchain/overview';
  await put('content/typescript/overview.md',article(tsOverview)+fence('# ts test comment'));

  const pins = {repo:'https://github.com/langchain-ai/docs',commit:'a'.repeat(40)};
  const sidebarSource = 'https://docs.langchain.com/oss/python/integrations/embeddings';
  const sections = SECTION_HUBS.map(({slug}) => ({
    slug, items:[{type:'page',slug:'sample',title:'Guide',source:slug==='integrations' ? sidebarSource : 'https://docs.langchain.com/fixture/'+slug}],
  }));
  await json('data/section-inventory.json',{...pins,sections});
  await Promise.all(SECTION_HUBS.map(({slug}) => put('content/top-sections/'+slug+'.md','---\ndescriptionZh: 实用指南\n---\n'+prose.repeat(10)+'\n')));
  const sectionPage = sections.find(section => section.slug==='langgraph').items[0];
  await put('content/sections/langgraph/sample.md',article(sectionPage.source)+fence('# section comment'));
  const integrationPath = 'embeddings/sample';
  await json('data/integration-catalogue-inventory.json',{
    ...pins, liveLinksWithoutPinnedMdx:[],
    groups:[{slug:'embeddings',titleZh:'嵌入模型',items:[{
      category:'embeddings',title:'Example',source:sidebarSource+'/sample',sharedBetweenLanguages:false,sidebar:false,
      mdxPath:'src/oss/python/integrations/'+integrationPath+'.mdx',upstreamBlob:'b'.repeat(40),catalogueParents:[sidebarSource],
    }]}],
    summary:{sidebarCount:1,catalogueOnlyPinnedMdxCount:1,catalogueOnlyFoundInLiveLandingPages:1,
      catalogueOnlyNotFoundInLiveLandingPages:0,pinnedIntegrationMdxCount:2,liveLandingLinksWithoutPinnedMdx:0},
  });

  const refPath = 'python/fixture/greeting';
  const ref = code => put('content/reference/'+refPath+'.md','---\nstatus: translated\nkind: function\ntitle: greeting\nsource: https://reference.langchain.com/'+refPath+'\ndescriptionZh: 一个供构建测试使用的函数。\n---\n'+prose+fence(code));
  const guideCode = '# guide comment';
  const referenceCode = 'def greeting():\n    return "a<b>"';
  await ref(referenceCode);

  async function release(dir) {
    const dest = path.join(fixture,dir);
    const child = await exec(process.execPath,[path.join(fixture,'build.mjs'),'--release'],{
      cwd:fixture, env:{...process.env,SITE_INVENTORY:path.join(fixture,'data/inventory.json'),
        SITE_SECTION_INVENTORY:path.join(fixture,'data/section-inventory.json'),
        SITE_INTEGRATION_CATALOGUE_INVENTORY:path.join(fixture,'data/integration-catalogue-inventory.json'),
        SITE_CONTENT_DIR:path.join(fixture,'content'),SITE_DIST_DIR:dest},
    });
    assert.equal(JSON.parse(child.stdout).issues,0);
    return relative => fs.readFile(path.join(dest,relative),'utf8');
  }
  async function verify(read) {
    const guide=await read('docs/overview/index.html');
    const reference=await read('reference/'+refPath+'/index.html');
    const match = /<link rel="stylesheet" href="(\/assets\/syntax-([\da-f]{16})\.css)">/.exec(guide);
    assert.ok(match,'the built guide links to a fingerprinted stylesheet');
    const [link,href,hash] = match;
    const css = await read(href.slice(1));
    assert.equal(createHash('sha256').update(css).digest('hex').slice(0,16),hash);
    assert.ok((await read('assets/styles.css')).endsWith(css),'the old stylesheet URL keeps complete syntax styling');
    assert.match(css,/\.shiki span\{color:var\(--shiki-light,inherit\)/);
    assert.match(css,/:root\[data-theme=dark\] \.shiki span\{color:var\(--shiki-dark,inherit\)/);
    assert.match(css,/@media\(prefers-color-scheme:dark\)/);

    const sharedApp = await read('assets/app-search-v1.js');
    assert.equal(await read('assets/app.js'), sharedApp, 'cached HTML can still load the legacy asset URL');
    assert.match(sharedApp, /function mountSearchDialog\(\)/);
    assert.match(sharedApp, /if \(existing\) return existing;/);
    assert.match(sharedApp, /<dialog id="search-dialog"/);
    assert.match(sharedApp, /aria-controls="search-results"/);

    const section = await read('sections/langgraph/sample/index.html');
    for (const html of [guide,section,reference]) {
      assert.ok(tokenClasses(html).size > 0);
      for (const name of tokenClasses(html)) {
        const declarations = css.match(new RegExp('\\.shiki \\.'+name+'\\{([^}]+)\\}'))?.[1];
        assert.match(declarations ?? '',/--shiki-light:#[\da-f]+/i,name);
        assert.match(declarations ?? '',/--shiki-dark:#[\da-f]+/i,name);
      }
    }
    for (const html of [guide,section,reference,...await Promise.all([
      'index.html','404.html','sections/langgraph/index.html','sections/integrations/catalogue/index.html',
      'reference/index.html','reference/javascript/index.html','reference/_catalog/python/index.html',
    ].map(read))]) {
      assert.equal(html.split(link).length,2,'production wrappers include the exact same stylesheet once');
      assert.ok(html.includes(legacyHref));
      assert.equal(html.split('src="/assets/app-search-v1.js"').length,2,'only the cache-safe client script is loaded');
      assert.ok(!html.includes('<dialog id="search-dialog"'),'closed search markup is shared, not embedded');
    }
    return {href,css,guide,reference};
  }
  const first = await verify(await release('first'));
  assert.ok(first.guide.includes(guideCode));
  assert.match(first.reference,/&quot;a&lt;b&gt;&quot;/);
  assert.ok([...tokenClasses(first.reference)].some(name => !tokenClasses(first.guide).has(name)),
    'the API reference contributes palette styles not found on the guide');

  await ref(referenceCode+'\n\nclass Model(Base):\n    count = 1');
  const second = await verify(await release('second'));
  assert.notEqual(second.href,first.href,'changes to the necessary token palette use a new URL');
  assert.ok([...tokenClasses(second.reference)].some(name => !first.css.includes('.shiki .'+name)),
    'a cached copy of version 1 styles lacks a token in version 2, which the new URL supplies');
});
