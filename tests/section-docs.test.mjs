import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { SECTION_HUBS } from '../src/section-hubs.mjs';
import { loadSectionDocs } from '../src/section-docs.mjs';
import { renderIntegrationCatalogue, renderSectionDirectory, renderSectionSidebar } from '../src/section-navigation.mjs';
import { markdownToDocument } from '../src/markdown.mjs';
import { repairSectionExportQuotes } from '../src/section-export.mjs';

const official = route => 'https://docs.langchain.com' + route;
const pageItem = (slug, fields={}) => ({type:'page',slug,title:'Guide',titleZh:'实用指南',source:official('/' + slug),...fields});

async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'lc-sections-test-'));
  t.after(() => fs.rm(root,{recursive:true,force:true}));
  const inventoryFile = path.join(root, 'inventory.json');
  const contentDir = path.join(root, 'content');
  const inventory = {repo:'https://github.com/langchain-ai/docs',commit:'e'.repeat(40),
    sections: SECTION_HUBS.map(({slug})=>({slug,items:[pageItem(slug)]})),
  };
  const guide = {slug:'agents',source:official('/existing-agents'),titleZh:'智能体',status:'translated'};
  const guideSources = new Map([['/existing-agents',guide]]);
  inventory.sections.find(s=>s.slug==='langgraph').items = [{
    type:'group',title:'Patterns',titleZh:'模式',items:[pageItem('nested/translated'),pageItem('nested/pending')],
  },pageItem('agents',{source:guide.source, route:'/docs/agents/',existingRoute:'/docs/agents/'})];
  inventory.sections.find(s=>s.slug==='learn').items = [pageItem('shared',{
    source:official('/renamed'),canonicalSource:official('/nested/translated'),
    route:'/sections/langgraph/nested/translated/', sharedRoute:'/sections/langgraph/nested/translated/',
  })];
  async function store(slug,markdown) {
    const file = path.join(contentDir,'sections',slug+'.md');
    await fs.mkdir(path.dirname(file),{recursive:true});
    await fs.writeFile(file,markdown);
  }
  const persist = () => fs.writeFile(inventoryFile,JSON.stringify(inventory));
  const load = () => loadSectionDocs({inventoryFile,contentDir,guideSources});
  await persist();
  return {root,inventory,store,persist,load,inventoryFile,contentDir,guideSources};
}
const article = (url,status='translated') => `---\ntitle: Guide\ntitleZh: 中文指南\nsource: ${url}\nstatus: ${status}\n---\n# 中文指南\n\n以下内容解释如何构建工作流并检查状态持久化和人工审核流程。\n`;

test('pinned section tree publishes full Chinese content, reuses real routes, and gives pending items no link', async t => {
  const f = await fixture(t);
  await f.store('langgraph/nested/translated',article(official('/nested/translated')));
  await f.store('langgraph/nested/pending',article(official('/nested/pending')).replace('status: translated\n',''));
  const loaded = await f.load();
  const graph = loaded.sections.get('langgraph');
  assert.deepEqual(graph.coverage,{total:3,translated:2,reused:1,pending:1});
  assert.deepEqual(loaded.sections.get('learn').coverage,{total:1,translated:1,reused:1,pending:0});
  assert.equal(loaded.pages.length,1);
  assert.equal(loaded.officialEntries.get('/renamed').route,'/sections/langgraph/nested/translated/');
  assert.equal(loaded.officialEntries.has('/nested/pending'),false);
  assert.ok(loaded.pending.find(page=>page.slug.endsWith('/nested/pending')));
  const markup = renderSectionSidebar(graph,'sections/langgraph/nested/translated');
  assert.match(markup,/<details open>/);
  assert.match(markup,/href="\/sections\/langgraph\/nested\/translated\/" aria-current="page"/);
  assert.match(markup,/href="\/docs\/agents\/"/);
  assert.doesNotMatch(markup,/href="[^"]*pending|href="https?:/);
  assert.match(markup,/aria-disabled="true"[\s\S]+待翻译/);
  const directory = renderSectionDirectory(graph);
  assert.match(directory,/2 \/ 3 篇已译/);
  assert.match(directory,/1 篇待翻译/);
  assert.match(directory,/https:\/\/github\.com\/langchain-ai\/docs\/tree\/e{40}/);
  assert.doesNotMatch(directory,/href="[^"]*pending/);
});

test('section build fails on source mismatch, orphan files, or code-only Chinese prose', async t => {
  const f = await fixture(t);
  await f.store('langgraph/nested/translated',article(official('/wrong')));
  await assert.rejects(f.load(),/Translation source does not match inventory/);
  await f.store('langgraph/nested/translated',article(official('/nested/translated')).replace(/以下内容[^\n]+/u, '```text\n这是只位于代码区块的中文字符示例而不是正文，所以不会被接受。\n```'));
  await assert.rejects(f.load(),/Unfinished Chinese section content/);
  await f.store('langgraph/nested/translated',article(official('/nested/translated')));
  await f.store('langgraph/missing-from-inventory',article(official('/nested/translated')));
  await assert.rejects(f.load(),/Missing from the pinned section inventory/);
});

test('pinned manifest has a nested, stable destination for all eight products', async () => {
  const inventory = JSON.parse(await fs.readFile(new URL('../data/section-inventory.json',import.meta.url),'utf8'));
  const guides = JSON.parse(await fs.readFile(new URL('../data/inventory.json',import.meta.url),'utf8'));
  const guideSources = new Map(guides.pages.map(page=>[new URL(page.source).pathname,{...page,status:'translated'}]));
  const contentDir = await fs.mkdtemp(path.join(os.tmpdir(), 'lc-empty-sections-'));
  try {
    const catalogueInventoryFile = new URL('../data/integration-catalogue-inventory.json',import.meta.url);
    const loaded = await loadSectionDocs({contentDir,guideSources,catalogueInventoryFile});
    assert.equal(loaded.report.commit,inventory.commit);
    assert.deepEqual([...loaded.sections.keys()],SECTION_HUBS.map(hub=>hub.slug));
    assert.equal(loaded.report.total,183);
    assert.equal(loaded.report.uniqueTargets,178);
    assert.equal(loaded.report.uniqueTranslated,17);
    assert.equal(loaded.report.translated,18);
    assert.equal(loaded.report.pending,165);
    assert.equal(loaded.report.newPages,0);
    assert.equal(loaded.report.sections.integrations.total,25);
    assert.equal(loaded.integrationCatalogue.report.total,288);
    assert.equal(loaded.integrationCatalogue.report.translated,0);
    assert.equal(loaded.integrationCatalogue.report.pending,288);
    assert.equal(loaded.integrationCatalogue.report.notInVerifiedCatalogues,57);
    assert.equal(loaded.integrationCatalogue.report.linkedWithoutPinnedSource,0);
  } finally {await fs.rm(contentDir,{recursive:true,force:true});}
});

const integrationPrefix = '/oss/python/integrations/';
const detailItem = (name, fields={}) => ({
  source:official(integrationPrefix+'embeddings/'+name),
  mdxPath:'src/oss/python/integrations/embeddings/'+name+'.mdx',
  upstreamBlob:'0'.repeat(40), title:'Package '+name, category:'embeddings',
  sharedBetweenLanguages:false, sidebar:false, sitemap:false,
  catalogueParents:[official(integrationPrefix+'embeddings')], ...fields,
});

async function catalogueFixture(t) {
  const f = await fixture(t);
  const catalogueInventoryFile = path.join(f.root,'catalogue.json');
  f.inventory.sections.find(group=>group.slug==='integrations').items = [pageItem('embeddings',{
    source:official(integrationPrefix+'embeddings/index'),
    canonicalSource:official(integrationPrefix+'embeddings'),
  })];
  await f.persist();
  const inventory = {repo:f.inventory.repo,commit:f.inventory.commit,
    groups:[{slug:'embeddings',titleZh:'嵌入模型',items:[
      detailItem('present'),detailItem('partial'),detailItem('private',{catalogueParents:[]}),
    ]}],
    summary:{sidebarCount:1,catalogueOnlyPinnedMdxCount:3,catalogueOnlyFoundInLiveLandingPages:2,
      catalogueOnlyNotFoundInLiveLandingPages:1,pinnedIntegrationMdxCount:4,liveLandingLinksWithoutPinnedMdx:0},
    liveLinksWithoutPinnedMdx:[],
  };
  const persistCatalogue = () => fs.writeFile(catalogueInventoryFile,JSON.stringify(inventory));
  await persistCatalogue();
  const load = () => loadSectionDocs({
    inventoryFile:f.inventoryFile, catalogueInventoryFile, contentDir:f.contentDir, guideSources:f.guideSources,
  });
  return {...f,catalogueInventory:inventory,load,persistCatalogue};
}

test('integration details publish separately and language-neutral links map to verified Chinese routes', async t => {
  const f = await catalogueFixture(t);
  const publishedSource = official(integrationPrefix+'embeddings/present');
  await f.store('integrations/embeddings',article(official(integrationPrefix+'embeddings')));
  await f.store('integrations/embeddings/present',article(publishedSource)+'\n## 设置 {#setup}\n');
  await f.store('integrations/embeddings/partial',article(official(integrationPrefix+'embeddings/partial'),'partial'));
  const loaded = await f.load();
  const integration = loaded.sections.get('integrations');
  const catalogue = loaded.integrationCatalogue;
  const route = '/sections/integrations/embeddings/present/';
  assert.deepEqual(integration.coverage,{total:1,translated:1,reused:0,pending:0});
  assert.equal(loaded.report.newPages,1);
  assert.equal(catalogue.report.total,2);
  assert.equal(catalogue.report.translated,1);
  assert.equal(catalogue.report.pending,1);
  assert.equal(catalogue.report.notInVerifiedCatalogues,1);
  assert.deepEqual(catalogue.pending,[{slug:'sections/integrations/embeddings/partial',source:official(integrationPrefix+'embeddings/partial')}]);
  assert.equal(catalogue.pages[0].route,route);
  assert.equal(loaded.officialEntries.get(integrationPrefix+'embeddings/present'),catalogue.pages[0]);
  assert.ok(!loaded.officialEntries.has(integrationPrefix+'embeddings/partial'));

  for (const nav of [renderSectionSidebar(integration,'sections/integrations/catalogue'),renderSectionDirectory(integration)]) {
    assert.match(nav,/href="\/sections\/integrations\/catalogue\/"/);
    assert.doesNotMatch(nav,/embeddings\/present\//); // No giant detail tree on every page.
  }
  const index = renderIntegrationCatalogue(catalogue);
  assert.match(index,/1 \/ 2 篇已译/);
  assert.match(index,/1 篇待翻译/);
  assert.match(index,/href="\/sections\/integrations\/embeddings\/present\/"/);
  assert.match(index,/Package partial[\s\S]*待翻译/);
  assert.doesNotMatch(index,/href="[^"]*partial|Package private/);

  const target = markdownToDocument(catalogue.pages[0].originalBody,catalogue.pages[0],loaded.officialEntries);
  const md = [
    '[中性路径](/oss/integrations/embeddings/present.md?a=b#setup)',
    '[绝对路径](/oss/python/integrations/embeddings/present/)',
    '[未译路径](/oss/integrations/embeddings/partial#setup)',
    '[缺少锚点](/oss/integrations/embeddings/present#other)',
    '[另种语言](/oss/javascript/integrations/embeddings/present)',
    '[英文原文](/oss/integrations/embeddings/present)',
    '[未核实](/oss/integrations/embeddings/private)',
  ].join(' ');
  const doc = markdownToDocument(md,{
    slug:'sections/integrations/embeddings',source:official(integrationPrefix+'embeddings'),
    integrationCatalogueAliases:catalogue.sourceAliases,
    canMapSourceFragment:(mapped,url)=>mapped.route===route && target.ids.has(url.hash.slice(1)),
  },loaded.officialEntries);
  assert.match(doc.html,/href="\/sections\/integrations\/embeddings\/present\/\?a=b#setup">中性路径/);
  assert.match(doc.html,/href="\/sections\/integrations\/embeddings\/present\/">绝对路径/);
  assert.match(doc.html,/href="https:\/\/docs\.langchain\.com\/oss\/python\/integrations\/embeddings\/partial#setup">未译路径/);
  assert.match(doc.html,/href="https:\/\/docs\.langchain\.com\/oss\/python\/integrations\/embeddings\/present#other">缺少锚点/);
  assert.match(doc.html,/href="https:\/\/docs\.langchain\.com\/oss\/javascript\/integrations\/embeddings\/present">另种语言/);
  assert.match(doc.html,/href="https:\/\/docs\.langchain\.com\/oss\/python\/integrations\/embeddings\/present">英文原文/);
  assert.match(doc.html,/href="https:\/\/docs\.langchain\.com\/oss\/integrations\/embeddings\/private">未核实/);
});

test('integration catalogue rejects mismatched evidence, paths and nonpublic translations', async t => {
  const f = await catalogueFixture(t);
  const manifest = f.catalogueInventory;
  const entries = manifest.groups[0].items;
  const update = async (index,entry) => { entries[index]=entry; await f.persistCatalogue(); };
  manifest.commit='f'.repeat(40);
  await f.persistCatalogue();
  await assert.rejects(f.load(),/same pinned commit/);
  manifest.commit=f.inventory.commit;
  await update(0,detailItem('present',{catalogueParents:[official(integrationPrefix+'not-in-sidebar')]}));
  await assert.rejects(f.load(),/Invalid or duplicate integration catalogue entry/);
  await update(0,detailItem('../traversal'));
  await assert.rejects(f.load(),/Invalid or duplicate integration catalogue entry/);
  await update(0,detailItem('partial'));
  await assert.rejects(f.load(),/Invalid or duplicate integration catalogue entry/);
  await update(0,detailItem('present'));
  manifest.summary.catalogueOnlyFoundInLiveLandingPages++;
  await f.persistCatalogue();
  await assert.rejects(f.load(),/count disagrees with inventory/);
  manifest.summary.catalogueOnlyFoundInLiveLandingPages--;
  await f.persistCatalogue();
  await f.store('integrations/embeddings/present', article(official(integrationPrefix+'embeddings/wrong')));
  await assert.rejects(f.load(),/Translation source does not match inventory/);
  await f.store('integrations/embeddings/present', article(official(integrationPrefix+'embeddings/present'),'draft'));
  await f.store('integrations/embeddings/private',article(official(integrationPrefix+'embeddings/private')));
  await assert.rejects(f.load(),/Missing from the pinned section inventory or verified integration catalogue/);
});

test('official quote exports produce cards, accordions, and usable tabs without changing code', () => {
  const lines = ['# 内容', '', '> [accordion] 配置服务', '>', '', '> 正文', '>', '> ```python', '> print("<tags> & 中文")', '> ```', '', '> [tab] Python', '>', '> Python 选项。', '', '> [tab] REST', '>', '> REST 选项。', '', '> [card] [工具](https://docs.langchain.com/oss/python/langchain/tools.md#tools)', '>', '> 打开工具指南。', '', '> [card] [安全项](javascript:alert%281%29)', '>', '> 此项不能执行危险链接。', '', '```text', '> [card] literal', '>', '', '> literal', '```'];
  const markdown = lines.join('\n');
  assert.ok(repairSectionExportQuotes(markdown).includes(lines.slice(-6).join('\n')));
  const mapped = {slug:'tools'};
  const sources = new Map([['/oss/python/langchain/tools',mapped]]);
  const doc = markdownToDocument(markdown,{slug:'sections/overview/guide',source:official('/guide'),canMapSourceFragment:()=>false},sources);
  assert.match(doc.html,/class="doc-accordion"/);
  assert.match(doc.html,/role="tablist"/);
  assert.match(doc.html,/role="tabpanel"/);
  assert.match(doc.html,/class="doc-card-group doc-card-group--cols-2"/);
  assert.match(doc.html,/href="https:\/\/docs.langchain.com\/oss\/python\/langchain\/tools#tools"/);
  assert.doesNotMatch(doc.html,/javascript:/);
  assert.match(doc.html,/&lt;tags&gt; &amp; 中文/);
  assert.match(doc.html,/data-copy-code/);
  assert.match(doc.html,/\[card\] literal/);
});

test('nested exported tabs and alternate package-manager fences become independent tablists', () => {
  const raw = [
    '# 中国语', '', '> [tab] 托管版', '>', '> > [tab] OpenAI', '> >', '> > 使用 OpenAI。',
    '>', '> > [tab] Gemini', '> >', '> > 使用 Gemini。', '', '> [tab] 本地版', '>', '> 使用本地版本。', '',
    '```bash pip', 'pip install langgraph', '```', '', '```bash uv', 'uv add langgraph', '```', '',
    '> [tab] 单个示例', '>', '> 一个单独的示例仍可以阅读。',
  ].join('\n');
  const doc = markdownToDocument(raw,{slug:'sections/langgraph/install',source:official('/install')},new Map());
  assert.doesNotMatch(doc.html,/\[tab\]/);
  assert.equal([...doc.html.matchAll(/role="tablist"/gu)].length,4);
  assert.match(doc.html,/data-tab-sync="provider"/);
  assert.match(doc.html,/data-tab-sync="package"/);
  assert.match(doc.html,/aria-label="安装方式"/);
  assert.match(doc.html,/data-copy-code/);
  assert.ok(doc.code.includes('pip install langgraph'));
  assert.ok(doc.code.includes('uv add langgraph'));
});

test('links explicitly labeled English keep the upstream URL when a validated local version exists', () => {
  const slug = 'sections/overview/guide';
  const origin = official('/guide');
  const sources = new Map([['/localize',{route:'/sections/overview/localize/'}]]);
  const doc = markdownToDocument('[产品专题](/localize.md) · [官方介绍（英文）](/localize.md)', {slug,source:origin},sources);
  assert.match(doc.html,/href="\/sections\/overview\/localize\/">产品专题/);
  assert.match(doc.html,/href="https:\/\/docs.langchain.com\/localize">官方介绍（英文）/);
});
