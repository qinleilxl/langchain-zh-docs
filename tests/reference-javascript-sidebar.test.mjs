import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { javascriptReferenceSidebarLinks, loadReference, makeReferenceSearchIndex, referenceDirectoryRoutes, resolveReferenceURL, writeReference } from '../src/reference.mjs';
import { prepareJavascriptSidebar, renderJavascriptSidebarGroups } from '../src/reference-javascript-sidebar.mjs';

const official = '/javascript/';
const local = '/reference/javascript/';
const packageIds = groups => groups.map(group=>group.id);
const labels = group => group.rows.map(row=>row.title);
const nav = html => html.split('<div class="ref-js-nav"')[1]?.split('<nav class="ref-mobile-products"')[0];
const exact = markup => [...markup.matchAll(/data-nav-slug="([^"]+)" aria-current="page"/g)].map(match=>match[1]);

test('JavaScript follows the official group order, row order and disclosure model', () => {
  const {groups}=prepareJavascriptSidebar({entries:[],bySlug:new Map()},new Map());
  assert.deepEqual(packageIds(groups.langchain),['langchain','langchain-core','langchain-textsplitters','langchain-mcp-adapters']);
  assert.deepEqual(labels(groups.langchain[0]),['Browser','Universal','Hub','Node','Load','Serializable','Encoder Backed','File System','In Memory','Tools']);
  assert.equal(groups.langchain[1].rows.length,72);
  assert.deepEqual(groups.langchain[1].rows.slice(0,8).map(row=>row.slug),[
    'langchain-core/agents','langchain-core/caches','langchain-core/callbacks/base',
    'langchain-core/callbacks/dispatch','langchain-core/callbacks/dispatch/web','langchain-core/callbacks/manager',
    'langchain-core/callbacks/promises','langchain-core/chat_history',
  ]);
  assert.deepEqual(labels(groups.langchain[1]).slice(-5),['Testing','Tiktoken','Types','Uuid','Vectorstores']);
  assert.ok(groups.langchain.every(g=>!g.disclosure));
  assert.deepEqual(groups.langgraph.filter(g=>g.disclosure).map(g=>g.id),
    ['langchain-react','langchain-vue','langchain-svelte','langchain-angular']);
  assert.deepEqual(groups.langgraph.filter(g=>g.disclosure).map(g=>g.rows.length),[14,14,13,13]);
  assert.deepEqual(labels(groups.langgraph[1]).slice(0,5),['Overview','Getting started','useStream','Selectors','Interrupts & headless tools']);
  assert.deepEqual(labels(groups.langgraph[2]).slice(-3),['provideStream & context','Type safety','Migrating to v1']);
  assert.equal(groups.langgraph[4].rows[2].slug,'langchain-angular/inject-stream');
  assert.equal(groups.integrations.length,25);
  assert.equal(groups.integrations.find(g=>g.title==='Google').disclosure,false);
  assert.deepEqual(labels(groups.deepagents[1]),['Overview','Server','Adapter','IDE Integration']);
  assert.deepEqual(labels(groups.langsmith[0]),['Client']);
});

test('static JavaScript sidebar links local translations and descendant indexes only',async t=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'langchain-js-reference-sidebar-'));
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  const contentDir=path.join(dir,'content'), staged=path.join(dir,'dist');
  const entries=[
    ['langchain','package'],['langchain/browser','module'],['langchain-core/messages','module'],
    ['langchain-core/messages/AIMessage','class'],['langchain-react','package'],
    ['langchain-react/getting-started','module'],['langchain-vue','package'],
    ['langchain-vue/getting-started','module'],['langchain-angular/inject-stream','function'],
  ];
  for(const [slug,kind] of entries){
    const file=path.join(contentDir,'javascript',slug+'.md');
    await fs.mkdir(path.dirname(file),{recursive:true});
    await fs.writeFile(file,`---\nsource: https://reference.langchain.com/javascript/${slug}\nstatus: translated\ntitle: ${slug.split('/').at(-1)}\nkind: ${kind}\ndescriptionZh: 参考文档摘要。\n---\n\n这是用于测试参考导航的文档正文。\n\n## 细节 {#details}\n`);
  }
  const aliasFile=path.join(dir,'aliases.json');
  await fs.writeFile(aliasFile,JSON.stringify({[official+'langchain-core/messages/tool']:official+'langchain-core/messages#details'}));
  const reference=await loadReference({contentDir,aliasFile,inventoryFile:path.join(dir,'inventory.json'),legacyFile:path.join(dir,'legacy.json')});
  await writeReference({reference,staged});
  const page=slug=>fs.readFile(path.join(staged,local,slug,'index.html'),'utf8');
  const rootNav=nav(await page('langchain'));
  assert.doesNotMatch(rootNav,/data-js-nav-src|Package index|All packages|ref-side-overview|https:\/\//);
  assert.deepEqual(exact(rootNav),['langchain']);
  assert.match(rootNav,/href="\/reference\/javascript\/langchain\/browser\/" data-nav-slug="langchain\/browser"/);
  assert.match(rootNav,/data-nav-untranslated[^>]*><span class="ref-side-label">通用接口 <small lang="en">Universal<\/small><\/span><small class="ref-js-nav-status">未翻译<\/small>/);
  assert.match(rootNav,/href="\/reference\/javascript\/langchain-core\/" data-nav-slug="langchain-core"[^>]*>.*?中文索引/);
  assert.match(rootNav,/href="\/reference\/javascript\/langchain-core\/messages\/#details"/);
  const modulePage=nav(await page('langchain-core/messages'));
  const symbolPage=nav(await page('langchain-core/messages/AIMessage'));
  assert.match(modulePage,/data-js-nav-package="langchain-core" data-current/);
  const assetHref=/data-js-nav-src="([^"]+)"/.exec(modulePage)?.[1];
  assert.match(assetHref,/^\/assets\/reference-javascript-sidebar-[0-9a-f]{12}\.js$/);
  assert.ok(symbolPage.includes(assetHref));
  assert.match(modulePage,/<noscript><a href="\/reference\/javascript\/langchain\/">查看完整项目目录<\/a><\/noscript>/);
  assert.doesNotMatch(symbolPage,/langchain-core\/caches/);
  const compiled=(await fs.readFile(path.join(staged,assetHref),'utf8')).replace(/^export default /,'').trim().slice(0,-1);
  const templates=JSON.parse(compiled);
  assert.match(templates.langchain,/Browser[\s\S]+Universal/);
  assert.match(templates.langgraph,/data-js-nav-package="langchain-react"><details>[\s\S]*data-js-nav-package="langchain-vue"><details>/);
  assert.doesNotMatch(JSON.stringify(templates),/https:\/\/|aria-current/);

  const groups=reference.languages.get('javascript').sidebar.groups;
  const react=renderJavascriptSidebarGroups(groups.langgraph,{activePackage:'langchain-react',activePath:local+'langchain-react/'});
  assert.match(react,/data-js-nav-package="langchain-react" data-current><details open>/);
  assert.match(react,/data-js-nav-package="langchain-vue"><details>/);
  assert.deepEqual(exact(react),['langchain-react']);
  const moduleNav=renderJavascriptSidebarGroups(groups.langchain,{activePackage:'langchain-core',activePath:local+'langchain-core/messages/'});
  assert.deepEqual(exact(moduleNav),['langchain-core/messages']);
  const symbolNav=renderJavascriptSidebarGroups(groups.langchain,{activePackage:'langchain-core',activePath:local+'langchain-core/messages/AIMessage/'});
  assert.deepEqual(exact(symbolNav),[]);

  const core=await page('langchain-core');
  assert.match(core,/尚未收录此页面的完整中文译文/);
  assert.match(core,/已发布的中文参考/);
  assert.match(core,/href="\/reference\/javascript\/langchain-core\/messages\//);
  assert.ok(referenceDirectoryRoutes(reference).includes(local+'langchain-core/'));
  assert.equal(makeReferenceSearchIndex(reference,'javascript').some(e=>e.slug==='langchain-core'),false);
  assert.equal(resolveReferenceURL('https://reference.langchain.com/javascript/langchain-core',reference),null);
  for(const href of javascriptReferenceSidebarLinks(reference)){
    const route=href.split('#')[0];
    assert.ok(referenceDirectoryRoutes(reference).includes(route)||reference.entries.some(e=>e.url===route),href);
  }
});
