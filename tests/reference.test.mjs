import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {loadReference, makeReferenceSearchIndex, resolveReferenceURL, writeReference, referenceDirectoryRoutes} from '../src/reference.mjs';
import {scorePages} from '../src/search-core.mjs';

const base='https://reference.langchain.com';
const typescriptCoreSections=[
  ['section-classes','类','class'],['section-functions','函数','function'],
  ['section-modules','导出','export'],['section-interfaces','接口','interface'],
  ['section-types','类型','type'],
];
async function fixture(t) {
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'langchain-reference-test-'));
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  const contentDir=path.join(dir,'content');
  const aliasFile=path.join(dir,'aliases.json');
  const inventoryFile=path.join(dir,'inventory.json');
  const legacyFile=path.join(dir,'legacy.json');
  async function put(slug,title,kind,description,body,extras='',language='python') {
    const file=path.join(contentDir,language==='python'?'':language,slug+'.md');
    const sourcePath=slug==='_landing'?'/'+language:`/${language}/${slug}`;
    await fs.mkdir(path.dirname(file),{recursive:true});
    await fs.writeFile(file,`---\nsource: ${base}${sourcePath}\nstatus: translated\ntitle: ${title}\nkind: ${kind}\ndescriptionZh: ${description}\n${extras?extras+'\n':''}---\n${body}\n`);
  }
  const pkg='langchain-core';
  const mod=pkg+'/messages';
  const symbol=mod+'/ai/AIMessage';
  await put(pkg,pkg,'package','消息和工具的基础接口。','## 安装 {#installation}\n\n这个包为 LangChain 框架提供消息和工具使用的基础接口。','version: 1.8.0');
  await put(mod,'messages','module','基本消息类型。',`## 详情 {#description}\n\n该模块定义了对话消息使用的基础接口。\n\n[已收录的属性](${base}/python/${symbol}#tool_calls)；[没有翻译的英文段落](${base}/python/${symbol}#missing)；[其他包](${base}/python/langgraph)。`);
  await put(symbol,'AIMessage','class','模型输出与工具调用。',`模型输出与工具调用。\n\n## 签名 {#signature}\n\n\`\`\`python\nfrom langchain_core.messages import AIMessage\nclass AIMessage(BaseMessage):\n    pass\n\`\`\`\n\n## 工具调用 {#tool_calls}\n\n工具调用由模型输出。另见[当前属性](#tool_calls)、[英文段落](#not-available)和[非安全链接](javascript:alert%281%29)。`,'qualifiedName: langchain_core.messages.ai.AIMessage\ncodeSource: https://github.com/langchain-ai/langchain/blob/abcdef/libs/core/example.py#L2');
  await fs.writeFile(aliasFile,JSON.stringify({'/python/langchain_core/messages/#langchain_core.messages.ai.AIMessage.tool_calls':`/python/${symbol}#tool_calls`}));
  return {dir,pkg,mod,symbol,put,aliasFile,contentDir,inventoryFile,legacyFile};
}

test('localizes only covered case-sensitive Python URLs and verified anchors',async t=>{
  const f=await fixture(t);
  const r=await loadReference(f);
  const local=`/reference/python/${f.symbol}/`;
  assert.equal(r.report.total,3);
  assert.deepEqual(r.report.packages,[{id:'langchain-core',count:3,version:'1.8.0'}]);
  assert.equal(resolveReferenceURL(base+`/python/${f.symbol}.md?show=all#tool_calls`,r),local+'?show=all#tool_calls');
  assert.equal(resolveReferenceURL(base+'/python/langchain_core/messages/#langchain_core.messages.ai.AIMessage.tool_calls',r),local+'#tool_calls');
  assert.equal(resolveReferenceURL(base+'/python/langchain_core/messages/#other',r),null);
  assert.equal(resolveReferenceURL(base+`/python/${f.symbol}#missing`,r),null);
  assert.equal(resolveReferenceURL(base+`/python/${f.symbol.toLowerCase()}`,r),null);
  assert.equal(resolveReferenceURL('https://reference.langchain.com.evil.test/python/'+f.symbol,r),null);
  assert.equal(resolveReferenceURL('https://reference.langchain.com:333/python/'+f.symbol,r),null);
  assert.equal(resolveReferenceURL(base+'/?lang=typescript',r),null);
  assert.equal(resolveReferenceURL(base+'/?lang=python',r),'/reference/');
  const moduleDoc=r.bySlug.get(f.mod).doc.html;
  assert.ok(moduleDoc.includes('href="'+local+'#tool_calls"'));
  assert.ok(moduleDoc.includes('href="'+base+'/python/'+f.symbol+'#missing"'));
  const symbolDoc=r.bySlug.get(f.symbol).doc.html;
  assert.ok(symbolDoc.includes('href="#tool_calls"'));
  assert.ok(symbolDoc.includes('href="'+base+'/python/'+f.symbol+'#not-available"'));
  assert.ok(!symbolDoc.includes('javascript:'));
});

test('renders the TypeScript Core package groups in the official order, without a duplicate local directory',async t=>{
  const f=await fixture(t);
  const upstream=base+'/javascript/langchain-core';
  const body=['## 说明 {#section-description}\n\nLangChain.js 的核心抽象。',
    ...typescriptCoreSections.map(([id,title,kind])=>
      '## '+title+' {#'+id+'}\n\n- [`'+kind+'`]('+upstream+'/example/'+kind+')：所收录的中文摘要。'),
  ].join('\n\n');
  await f.put('langchain-core','"@langchain/core"','package','核心抽象。',body,'version: 1.4.1','javascript');
  await f.put('langchain-core/example/class','Example','class','可在本站打开的类。','这是一个示例类的说明。','','javascript');
  const r=await loadReference(f);
  const staged=path.join(f.dir,'site');
  await writeReference({reference:r,staged});
  const h=await fs.readFile(path.join(staged,'reference/javascript/langchain-core/index.html'),'utf8');
  assert.deepEqual([...h.matchAll(/data-core-kind="([^"]+)"/g)].map(m=>m[1]),['overview',...typescriptCoreSections.map(row=>row[2])]);
  assert.equal((h.match(/class="ref-core-card"/g)||[]).length,5);
  assert.ok(h.includes('href="/reference/javascript/langchain-core/example/class/"'));
  assert.ok(h.includes('href="'+upstream+'/example/interface"'));
  assert.match(h,/href="#section-interfaces" data-toc-kind="interface"[^]*?ref-rail-count">1<\/span>/);
  assert.doesNotMatch(h,/id="zh-reference-entries"/);
});

test('writes independent reference home, package/detail pages, and compact searchable index',async t=>{
  const f=await fixture(t);
  const r=await loadReference(f);
  const staged=path.join(f.dir,'dist');
  await writeReference({reference:r,staged});
  const home=await fs.readFile(path.join(staged,'reference/index.html'),'utf8');
  assert.match(home,/<h1>API 参考<\/h1>/);
  assert.match(home,/data-reference-home="true"/);
  assert.equal((home.match(/class="ref-project-card"/g)||[]).length,5);
  assert.match(home,/1 组 · 3 个条目/);
  assert.match(home,/href="\/docs\/overview\/"/);
  assert.match(home,/data-search-index="\/assets\/reference-search.json"/);
  const pkg=await fs.readFile(path.join(staged,'reference/python',f.pkg,'index.html'),'utf8');
  assert.match(pkg,/已收录的中文条目/);
  assert.match(pkg,/data-reference-filter="class"/);
  assert.match(pkg,/href="\/reference\/python\/langchain-core\/" aria-current="page"><span class="ref-side-label">概览 <small lang="en">Overview/);
  const page=await fs.readFile(path.join(staged,'reference/python',f.symbol,'index.html'),'utf8');
  const descendantMarkdown=await fs.readFile(path.join(staged,'reference/python',f.symbol,'page.md'),'utf8');
  assert.match(page,/aria-label="API 参考导航"/);
  assert.match(page,/id="tool_calls"/);
  assert.match(page,/href="#tool_calls"/);
  assert.match(page,/aria-label="本页目录"/);
  assert.match(page,/class="shiki"/);
  assert.match(page,/GitHub 源码/);
  assert.match(page,/<span class="community-brand">LangChain 中文 API<\/span>/);
  assert.match(page,/class="product-tabs ref-tabs"/);
  assert.match(page,/href="\/sections\/integrations\/">Integrations/);
  assert.match(page,/href="\/docs\/observability\/">LangSmith/);
  assert.match(page,/data-copy-page="\/reference\/python\/langchain-core\/messages\/ai\/AIMessage\/page\.md"/);
  assert.match(descendantMarkdown,/# AIMessage/);
  assert.equal((descendantMarkdown.match(/模型输出与工具调用。/g)||[]).length,1);
  assert.doesNotMatch(page,/<p>模型输出与工具调用。<\/p>/);
  assert.match(page,/aria-label="包版本 1\.8\.0">v<bdi>1\.8\.0/);
  assert.match(page,/class="ref-signature" id="signature"/);
  assert.match(page,/class="ref-source-summary"/);
  const index=makeReferenceSearchIndex(r);
  assert.equal(scorePages(index,'langchain_core.messages.ai.AIMessage')[0].p.slug,f.symbol);
  assert.equal(scorePages(index,'langchain_core.messages.AIMessage')[0].p.slug,f.symbol);
  assert.equal(scorePages(index,'工具调用')[0].p.slug,f.symbol);
  assert.equal(scorePages(index,'langchain-core')[0].p.slug,f.pkg);
  assert.equal(JSON.parse(await fs.readFile(path.join(staged,'assets/reference-search.json'),'utf8')).length,3);
  assert.doesNotMatch(JSON.stringify(index),/class AIMessage\(BaseMessage\)/);
  await assert.rejects(fs.stat(path.join(staged,'reference/python/langgraph/index.html')), {code:'ENOENT'});
});

test('matches the official Python Core sidebar and package-level table of contents',async t=>{
  const f=await fixture(t);
  const core='/reference/python/langchain-core/';
  const catalog='/reference/_catalog/python/p/langchain-core/';
  const body=[
    '## 简介 {#section-description}\n\n基础接口用于搭建模型和消息组件。\n\n### 安装 {#quick-install}\n\n请安装对应的软件包。',
    '## 按模块查找 {#modules}\n\n请按模块查找常用接口。',
    '## 类 {#section-classes}\n\n- 基础类。\n- 实现类。\n  - 补充说明。',
    '## 函数 {#section-functions}\n\n- 查找接口。',
    '## 模块 {#section-modules}\n\n- 消息模块。\n- 工具模块。',
    '## 类型 {#section-types}\n\n- 消息类型。',
  ].join('\n\n');
  await f.put(f.pkg,f.pkg,'package','消息和工具的基础接口。',body);
  const order=[
    ['','Overview'],['caches','Caches'],['callbacks','Callbacks'],['documents','Documents'],
    ['document-loaders','Document loaders'],['embeddings','Embeddings'],['exceptions','Exceptions'],
    ['language-models','Language models'],['serialization','Serialization'],['output-parsers','Output parsers'],
    ['prompts','Prompts'],['rate-limiters','Rate limiters'],['retrievers','Retrievers'],
    ['runnables','Runnables'],['utils','Utilities'],['vectorstores','Vector stores'],
  ];
  for (const slug of [...order.slice(1).map(([slug])=>slug).filter(slug=>slug!=='rate-limiters'),'language_models','tools']) {
    await f.put(`${f.pkg}/${slug}`,slug,'module','基础接口。','该模块提供构建 LangChain 应用所用的基础接口。');
  }
  const r=await loadReference(f);
  const staged=path.join(f.dir,'dist');
  await writeReference({reference:r,staged});
  const page=route=>fs.readFile(path.join(staged,route.slice(1),'index.html'),'utf8');
  const cases=[
    [core,core],
    [core+'language-models/',core+'language-models/'],
    [core+'language_models/',null],
    [core+'messages/',null],
    [core+'tools/',null],
    [`/reference/python/${f.symbol}/`,null],
    [catalog,null],
  ];
  for (const [route,selected] of cases) {
    const html=await page(route);
    const [,langchainTag]=/<details([^>]*)><summary><span class="ref-side-label">LangChain<\/span>/.exec(html);
    assert.equal(langchainTag,'');
    const [,rows]=/<details open><summary><span class="ref-side-label">核心 <small lang="en">LangChain Core<\/small><\/span>[\s\S]*?<\/summary><ul>([\s\S]*?)<\/ul><\/details>/.exec(html);
    const links=[...rows.matchAll(/<a href="([^"]+)"([^>]*)><span class="ref-side-label">([^<]+)<small lang="en">([^<]+)<\/small>/g)];
    assert.deepEqual(links.map(([,href,,zh,en])=>[href,zh.trim().length>0,en]),order.map(([slug,en])=>[
      slug==='rate-limiters'?base+'/python/langchain-core/rate-limiters':slug?core+slug+'/':core,true,en,
    ]));
    assert.deepEqual(links.filter(([, ,attrs])=>attrs.includes('aria-current="page"')).map(([,href])=>href),selected?[selected]:[]);
    assert.match(links.find(([, , , ,en])=>en==='Rate limiters')[2],/title="查看官方英文参考"/);
  }
  const overview=await page(core);
  const expected=[
    ['#section-description','overview',null],['#section-classes','class','2'],
    ['#section-functions','function','1'],['#section-modules','module','2'],['#section-types','type','1'],
  ];
  const readTOC=rows=>[...rows.matchAll(/<a href="([^"]+)" data-toc-kind="([^"]+)">([\s\S]*?)<\/a>/g)].map(([,href,kind,content])=>{
    assert.match(content,/<svg\b/);
    return [href,kind,/<span class="ref-rail-count">(\d+)<\/span>/.exec(content)?.[1]??null];
  });
  const [,desktop]=/<aside class="page-toc ref-page-toc"[\s\S]*?<nav><p>本页目录<\/p><ul>([\s\S]*?)<\/ul>/.exec(overview);
  const [,mobile]=/<div class="ref-mobile-rail">[\s\S]*?<p>本页目录<\/p><ul>([\s\S]*?)<\/ul>/.exec(overview);
  assert.deepEqual(readTOC(desktop),expected);
  assert.deepEqual(readTOC(mobile),expected);
  for (const id of ['quick-install','modules','zh-reference-entries',...expected.map(([href])=>href.slice(1))]) assert.ok(overview.includes(`id="${id}"`),id);
  assert.ok(overview.includes(`href="${catalog}"`));
  assert.deepEqual(r.languages.get('python').bySlug.get(f.mod).doc.toc.map(({id})=>id),['description']);
  for (const slug of ['messages','tools']) assert.ok(makeReferenceSearchIndex(r).some(entry=>entry.url===core+slug+'/'));
});

test('rejects invalid aliases, mismatched routes, and non-Chinese placeholder pages',async t=>{
  const f=await fixture(t);
  await fs.writeFile(f.aliasFile,JSON.stringify({'/python/old':`/python/${f.symbol}#missing`}));
  await assert.rejects(loadReference(f),/Unpublished reference alias target/);
  await fs.writeFile(f.aliasFile,'{}');
  await f.put('langchain/unfinished','unfinished','function','尚未完成。','Only an English paragraph.');
  await assert.rejects(loadReference(f),/Missing Chinese reference content/);
  const unfinished=path.join(f.contentDir,'langchain/unfinished.md');
  await fs.writeFile(unfinished,(await fs.readFile(unfinished,'utf8')).replace('/unfinished','/another'));
  await assert.rejects(loadReference(f),/filename and official URL disagree/);
});

test('preserves verified dotted module paths and attributes their own license', async t=>{
  const f=await fixture(t);
  const slug='langgraph.prebuilt/tool_node/ToolRuntime';
  await f.put(slug,'ToolRuntime','class','运行工具时可读取的上下文。','## 属性 {#properties}\n\n工具运行时由框架自动注入，用于读取调用上下文。','version: 1.1.0');
  const r=await loadReference(f);
  const staged=path.join(f.dir,'dist');
  await writeReference({reference:r,staged});
  assert.equal(resolveReferenceURL(base+'/python/'+slug+'#properties',r),'/reference/python/'+slug+'/#properties');
  const page=await fs.readFile(path.join(staged,'reference/python',slug,'index.html'),'utf8');
  assert.match(page,/href="\/reference-langgraph-license\.txt"/);
  assert.doesNotMatch(page,/href="\/reference-license\.txt"/);
  await f.put('langchain..core/Bogus','Bogus','class','无效的文件。','这条内容不应加载。');
  await assert.rejects(loadReference(f),/Invalid reference file path/);
});

test('accepts immutable package-level license paths but rejects branch and foreign paths', async t=>{
  const f=await fixture(t);
  const slug='langchain-openai/chat_models/base/ChatOpenAI';
  const license='https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE';
  const put=value=>f.put(slug,'ChatOpenAI','class','聊天模型接口。','这是 OpenAI 聊天模型的接口说明。','licenseSource: '+value);
  await put(license);
  const r=await loadReference(f);
  assert.equal(r.bySlug.get(slug).licenseSource,license);
  await put(license.replace('/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/','/main/'));
  await assert.rejects(loadReference(f),/Invalid GitHub license URL/);
  await put(license.replace('github.com/','github.com.evil.test/'));
  await assert.rejects(loadReference(f),/Invalid GitHub license URL/);
});

test('validates scoped npm paths and qualified names, localizes only approved languages and anchors, and keeps coverage accurate', async t=>{
  const f=await fixture(t);
  const ts='@langchain/core/messages/BaseMessage';
  const jp='langsmith/com/langchain/smith/OptionalField$Builder';
  const g='langsmith/APIKey';
  await f.put('@langchain/core','@langchain/core','package','消息与接口共用基础实现。','该软件包负责提供可供其他模块复用的类型与消息接口。','','javascript');
  await f.put(ts,'BaseMessage','class','基础消息与角色接口。','## 消息内容 {#content}\n\n基础消息实例同时保存消息内容和相应的角色信息。\n\n[项目文档](/java#install)。\n\n```typescript\nimport { BaseMessage } from "@langchain/core/messages";\n```','qualifiedName: @langchain/core/messages.BaseMessage','javascript');
  await f.put(jp,'OptionalField.Builder','class','可选字段构建器。','构建器逐步添加可选字段，最终生成可以序列化的值。','qualifiedName: com.langchain.smith.OptionalField.Builder','java');
  await f.put('_landing','LangSmith Java SDK','module','官方 Java SDK 参考的中文译文。','## 安装 {#install}\n\n可通过 Maven 引入客户端，再配置发送请求所需的信息。','','java');
  await f.put(g,'APIKey','function','用于获取调用的密钥。','函数按照既定顺序检查支持的环境变量，随后返回读取到的值。','qualifiedName: github.com/langchain-ai/langsmith-go.APIKey','go');
  await f.put('langsmith/Upcoming','Upcoming','type','尚未审阅。','说明内容暂缺。','status: draft','go');
  await f.put('langsmith/NotInSnapshot','NotInSnapshot','function','不在本次索引中的方法。','此方法来自单独核实的公开参考页面，已补充中文说明。','','java');
  const aliases=JSON.parse(await fs.readFile(f.aliasFile));
  aliases['/javascript/langchain-core/BaseMessage']='/javascript/'+ts+'#content';
  await fs.writeFile(f.aliasFile,JSON.stringify(aliases));
  await fs.writeFile(f.inventoryFile,JSON.stringify({snapshot:'2026-11-14',source:base+'/sitemap.xml',languages:{
    python:['/python/'+f.pkg,'/python/'+f.mod,'/python/'+f.symbol],
    javascript:['/javascript/@langchain/core','/javascript/'+ts,'/javascript/langchain-openai/ChatOpenAI'],
    java:['/java','/java/'+jp],
    go:['/go','/go/'+g,'/go/langsmith/Upcoming'],
  }}));
  const r=await loadReference(f);
  assert.deepEqual(r.report.languages.map(({id,listed,translated,published,unlistedPublished,pending})=>[id,listed,translated,published,unlistedPublished,pending]),[
    ['python',3,3,3,0,0],['javascript',3,2,2,0,1],['java',2,2,3,1,0],['go',3,1,1,0,2],
  ]);
  const tsRoute='/reference/javascript/'+ts+'/';
  assert.equal(resolveReferenceURL(base+'/javascript/'+ts+'.md?q=1#content',r),tsRoute+'?q=1#content');
  assert.equal(resolveReferenceURL(base+'/javascript/langchain-core/BaseMessage',r),tsRoute+'#content');
  assert.equal(resolveReferenceURL(base+'/?lang=javascript',r),'/reference/javascript/');
  assert.equal(resolveReferenceURL(base+'/java#install',r),'/reference/java/#install');
  assert.equal(resolveReferenceURL(base+'/go',r),null);
  assert.equal(resolveReferenceURL(base+'/go/langsmith/Upcoming',r),null);
  assert.equal(resolveReferenceURL(base+'/javascript/'+ts.toLowerCase(),r),null);
  assert.equal(r.languages.get('javascript').bySlug.get(ts).parent.slug,'@langchain/core');
  const staged=path.join(f.dir,'dist');
  await writeReference({reference:r,staged});
  const home=await fs.readFile(path.join(staged,'reference/index.html'),'utf8');
  assert.match(home,/2 \/ 3 篇已翻译/);
  assert.match(home,/另收录 1 个条目/);
  assert.match(home,/href="\/reference\/javascript\/">TypeScript/);
  const page=await fs.readFile(path.join(staged,tsRoute,'index.html'),'utf8');
  assert.match(page,/data-reference-label="TypeScript" data-search-index="\/assets\/reference-search-javascript.json"/);
  assert.match(page,/\/reference\/java\/#install/);
  assert.doesNotMatch(page,/OptionalField/);
  const java=await fs.readFile(path.join(staged,'reference/java',jp,'index.html'),'utf8');
  assert.match(java,/reference-langsmith-java-license\.txt/);
  assert.match(java,/OptionalField\.Builder/);
  const go=await fs.readFile(path.join(staged,'reference/go',g,'index.html'),'utf8');
  assert.match(go,/reference-langsmith-go-license\.txt/);
  await assert.rejects(fs.stat(path.join(staged,'reference/go/langsmith/Upcoming/index.html')),{code:'ENOENT'});
  assert.ok(referenceDirectoryRoutes(r).includes('/reference/_catalog/javascript/p/@langchain/core/'));
  const search=JSON.parse(await fs.readFile(path.join(staged,'assets/reference-search-javascript.json'),'utf8'));
  assert.equal(search.length,2);
  assert.equal(scorePages(search,'@langchain/core/messages.BaseMessage')[0].p.url,tsRoute);
  assert.equal(scorePages(search,'角色接口')[0].p.url,tsRoute);
  const goIndex=JSON.parse(await fs.readFile(path.join(staged,'assets/reference-search-go.json'),'utf8'));
  assert.equal(goIndex.length,1);
  assert.equal(goIndex[0].slug,g);
});

test('keeps the reference language menu within the current product',async t=>{
  const f=await fixture(t);
  const prose='此入口介绍该项目的主要参考内容，并保留相应的官方说明。';
  await f.put('langchain/overview','LangChain reference','module','LangChain 中文参考入口。',prose);
  await f.put('langchain','langchain','package','LangChain TypeScript 中文参考入口。',prose,'','javascript');
  await f.put('langchain/browser','Browser','module','供浏览器使用的模块。',prose,'','javascript');
  await f.put('langsmith','LangSmith','package','LangSmith 中文参考入口。',prose);
  await f.put('langsmith','langsmith','package','LangSmith TypeScript 中文参考入口。',prose,'','javascript');
  await f.put('langsmith/client','Client','class','LangSmith Java 中文客户端。',prose,'','java');
  await f.put('langsmith/Client','Client','class','LangSmith Go 中文客户端。',prose,'','go');
  const staged=path.join(f.dir,'dist');
  await writeReference({reference:await loadReference(f),staged});
  const getPage=url=>fs.readFile(path.join(staged,url,'index.html'),'utf8');
  const menu=page=>page.match(/<details class="dropdown language-picker ref-language-picker">([\s\S]*?)<\/details>/)?.[1]||'';
  const choices=html=>[...html.matchAll(/<a href="([^"]+)"( aria-current="true")?><span class="language-icon">[\s\S]*?<span lang="en">([^<]+)<\/span>([\s\S]*?)<\/a>/g)]
    .map(([,route,current,label,indicator])=>[label,route,Boolean(current),indicator.includes('language-choice-check')]);
  const typescriptPage=await getPage('reference/javascript/langchain/browser');
  const typescriptMenu=menu(typescriptPage);
  assert.match(typescriptMenu,/aria-label="切换参考语言，当前 TypeScript"/);
  assert.match(typescriptPage,/class="mobile-breadcrumb"[^>]*>[\s\S]*?<span lang="en">TypeScript<\/span><span aria-hidden="true">›<\/span><strong>Browser<\/strong><\/button>/);
  assert.deepEqual(choices(typescriptMenu),[
    ['Python','/reference/python/langchain/overview/',false,false],
    ['TypeScript','/reference/javascript/langchain/browser/',true,true],
  ]);
  assert.deepEqual(choices(menu(await getPage('reference/python/langchain/overview'))),[
    ['Python','/reference/python/langchain/overview/',true,true],
    ['TypeScript','/reference/javascript/langchain/',false,false],
  ]);
  assert.deepEqual(choices(menu(await getPage('reference/javascript/langsmith'))),[
    ['Python','/reference/python/langsmith/',false,false],
    ['TypeScript','/reference/javascript/langsmith/',true,true],
    ['Java','/reference/java/',false,false],
    ['Go','/reference/go/',false,false],
  ]);
  assert.deepEqual(choices(menu(await getPage('reference/java/langsmith/client'))).find(([label])=>label==='Java'),
    ['Java','/reference/java/langsmith/client/',true,true]);
  assert.match(await getPage('reference/go/langsmith/Client'),/data-search-index="\/assets\/reference-search-go\.json"/);
  assert.match(await getPage('reference/java/langsmith/client'),/data-search-index="\/assets\/reference-search-java\.json"/);
  const referenceHome=await getPage('reference');
  const languageTabs=[...referenceHome.matchAll(/<nav class="ref-index-tabs"[^>]*>([\s\S]*?)<\/nav>/g)];
  assert.ok(languageTabs.length);
  for(const [,tabs] of languageTabs) {
    assert.match(tabs,/href="\/reference\/javascript\/"[^>]*>[\s\S]*?<span lang="en">TypeScript<\/span><\/a>/);
    assert.doesNotMatch(tabs,/>JavaScript</);
  }
  const jsPage=await getPage('reference/javascript/langchain');
  for(const [slug,label] of [['deepagents','Deep Agents'],['langchain-langgraph','LangGraph'],['langchain-community','Integrations']]){
    assert.ok(jsPage.includes(`href="/reference/javascript/${slug}/">${label}</a>`));
    assert.ok((await getPage('reference/javascript/'+slug)).includes('data-reference-language="javascript"'));
  }
});

test('gates new content on explicit review and Chinese prose, rejecting misleading exporter sources', async t=>{
  const f=await fixture(t);
  const title='Fake';
  const slug='langsmith/'+title;
  const sourceFile=path.join(f.contentDir,'java',slug+'.md');
  await f.put(slug,title,'type','中文说明。','## 标题\n\n```java\n// 只有代码注释，不是供读者阅读的中文正文。\n```','','java');
  await assert.rejects(loadReference(f),/Missing Chinese reference content/);
  await f.put(slug,title,'type','中文说明。','待补充。\n\n这段话是占位内容，并非翻译后的准确正文。','','java');
  await assert.rejects(loadReference(f),/Unfinished Chinese reference content/);
  await f.put(slug,title,'type','中文说明。','构造完成后即可生成可供序列化操作使用的字段。','status: draft','java');
  assert.ok(!((await loadReference(f)).routes.has('/java/'+slug)));
  const approved=(await fs.readFile(sourceFile,'utf8')).replace('status: draft','');
  await fs.writeFile(sourceFile,approved.replace('status: translated\n',''));
  await assert.rejects(loadReference(f),/requires status: translated/);
  await fs.writeFile(sourceFile,approved.replace(base+'/java/',base+'/javascript/'));
  await assert.rejects(loadReference(f),/filename and official URL disagree/);
  await fs.writeFile(sourceFile,approved);
  await fs.writeFile(f.aliasFile,JSON.stringify({'/go/langsmith/BadAlias':'/java/'+slug}));
  await assert.rejects(loadReference(f),/Invalid reference alias language/);
});

test('paginates large package directories without embedding catalog entries in every detail',async t=>{
  const f=await fixture(t);
  const pkg='workflows';
  const prose='此条目提供面向同一业务流程的辅助接口以及相应的返回值。';
  await f.put(pkg,pkg,'package','工作流辅助包。',prose);
  for(let i=0;i<71;i++){
    const title='WorkflowAPI'+String(i).padStart(2,'0');
    await f.put(pkg+'/'+title,title,'function','工作流 API 函数。',prose);
  }
  const r=await loadReference(f);
  const staged=path.join(f.dir,'dist');
  await writeReference({reference:r,staged});
  const part=relative=>fs.readFile(path.join(staged,relative,'index.html'),'utf8');
  const home=await part('reference');
  const detail=await part('reference/python/workflows/WorkflowAPI70');
  const root=await part('reference/python/workflows');
  const catalog=await part('reference/_catalog/python/p/workflows');
  const after=await part('reference/_catalog/python/p/workflows/n/2');
  assert.doesNotMatch(home,/WorkflowAPI00/);
  assert.equal((root.match(/data-reference-row/g)||[]).length,36);
  assert.doesNotMatch(detail,/WorkflowAPI50/);
  assert.match(detail,/aria-current="page"[^>]*><bdi><code>WorkflowAPI70/);
  assert.match(catalog,/href="\/reference\/_catalog\/python\/p\/workflows\/n\/2\/" rel="next"/);
  assert.equal((catalog.match(/data-reference-row/g)||[]).length,60);
  assert.match(after,/WorkflowAPI70/);
  assert.match(after,/href="\/reference\/_catalog\/python\/p\/workflows\/" rel="prev"/);
});

test('registers the product overview heading and prefers the localized route from the reference home',async t=>{
  const f=await fixture(t);
  await f.put('langchain/overview','LangChain 参考','module','浏览 Python 软件包。',
    '# LangChain 参考 {#langchain-reference}\n\n中文概览介绍构建应用所需的软件包。');
  const r=await loadReference(f);
  const staged=path.join(f.dir,'dist');
  await writeReference({reference:r,staged});
  const overview=await fs.readFile(path.join(staged,'reference/python/langchain/overview/index.html'),'utf8');
  const home=await fs.readFile(path.join(staged,'reference/index.html'),'utf8');
  assert.equal(resolveReferenceURL(base+'/python/langchain/overview#langchain-reference',r),'/reference/python/langchain/overview/#langchain-reference');
  assert.match(overview,/<h1 id="langchain-reference">LangChain 参考<\/h1>/);
  assert.doesNotMatch(overview,/class="page-toc ref-page-toc"/);
  assert.match(home,/class="ref-project-card" href="\/reference\/python\/langchain\/overview\//);
});
