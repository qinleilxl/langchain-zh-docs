import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {loadReference,writeReference} from '../src/reference.mjs';

test('Python LangChain sidebar retains distinct Overviews, package state, and exact row selection',async t=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'langchain-reference-sidebar-'));
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  const contentDir=path.join(dir,'content');
  const staged=path.join(dir,'dist');
  const entries=[
    ['python','langchain','package'],['python','langchain/overview','module'],
    ['python','langchain-core','package'],['python','langchain-core/caches','module'],
    ['python','langchain-core/caches/BaseCache','class'],['python','langchain-core/messages','module'],
    ['python','langgraph','package'],['javascript','langchain','package'],
  ];
  for (const [language,slug,kind] of entries) {
    const file=path.join(contentDir,language==='python'?'':language,slug+'.md');
    await fs.mkdir(path.dirname(file),{recursive:true});
    await fs.writeFile(file,`---\nsource: https://reference.langchain.com/${language}/${slug}\nstatus: translated\ntitle: ${slug.split('/').at(-1)}\nkind: ${kind}\ndescriptionZh: 文档摘要。\n---\n\n这是用于测试参考导航的文档正文。\n`);
  }
  const reference=await loadReference({contentDir,aliasFile:path.join(dir,'aliases.json'),inventoryFile:path.join(dir,'inventory.json'),legacyFile:path.join(dir,'legacy.json')});
  await writeReference({reference,staged});
  const sidebar=async (language,slug)=>{
    const html=await fs.readFile(path.join(staged,'reference',language,slug,'index.html'),'utf8');
    return /<nav id="site-nav"[\s\S]*?(?=<nav class="ref-mobile-products")/.exec(html)?.[0];
  };
  const openGroups=nav=>[...nav.matchAll(/data-nav-package="([^"]+)" data-current><details open>/g)].map(match=>match[1]);
  const selected=nav=>[...nav.matchAll(/<a [^>]*href="([^"]+)" aria-current="page"/g)].map(match=>match[1]);
  const productOverview=await sidebar('python','langchain/overview');
  assert.match(productOverview,/data-python-langchain/);
  assert.match(productOverview,/class="ref-side-overview" href="\/reference\/python\/langchain\/overview\/" aria-current="page"/);
  assert.match(productOverview,/<details open><summary><span class="ref-side-label">LangChain<\/span>[\s\S]*?<ul><li><a href="\/reference\/python\/langchain\/">/);
  assert.deepEqual(openGroups(productOverview),['langchain']);
  assert.deepEqual(selected(productOverview),['/reference/python/langchain/overview/']);

  for (const [slug,exact] of [['langchain-core',true],['langchain-core/caches',true],['langchain-core/caches/BaseCache',false],['langchain-core/messages',false]]) {
    const nav=await sidebar('python',slug);
    assert.deepEqual(openGroups(nav),['langchain-core']);
    assert.deepEqual(selected(nav),exact?[`/reference/python/${slug}/`]:[]);
    assert.doesNotMatch(nav,/data-section-current/);
    assert.match(nav,/data-nav-package="langchain-classic"><details>/);
  }
  for (const [language,slug] of [['python','langgraph'],['javascript','langchain']]) {
    assert.doesNotMatch(await sidebar(language,slug),/data-python-langchain|data-nav-package/);
  }
});
