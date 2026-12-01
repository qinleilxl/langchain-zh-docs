import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeHTML, renderHome, renderDoc, frame, hrefPage, iconSprite, APP_SCRIPT_HREF } from './src/template.mjs';
import { readFrontmatter, markdownToDocument, canonicalPath } from './src/markdown.mjs';
import { loadReference, writeReference, resolveReferenceURL, referenceDirectoryRoutes, javascriptReferenceSidebarLinks } from './src/reference.mjs';
import { SECTION_HUBS, loadSectionHubs } from './src/section-hubs.mjs';
import { loadSectionDocs } from './src/section-docs.mjs';
import { renderIntegrationCatalogue, renderIntegrationCatalogueHint, renderSectionDirectory } from './src/section-navigation.mjs';
import { productNavigation } from './src/navigation.mjs';
import { renderSyntaxStylesheet } from './src/syntax.mjs';
import { iconSpriteFile } from './src/icon-sprite.mjs';
import { PYTHON_GUIDE, TYPESCRIPT_GUIDE, guideChoices, typescriptGuideInventory } from './src/guide-languages.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const args=process.argv.slice(2);
const requireAllSections=args.includes('--require-all-sections');
const requireAllIntegrationCatalogue=args.includes('--require-all-integration-catalogue');
const requireAllReference=args.includes('--require-all-reference');
const requireAllTypeScriptGuides=args.includes('--require-all-typescript-guides');
const release=args.includes('--release') || requireAllSections || requireAllIntegrationCatalogue || requireAllReference || requireAllTypeScriptGuides;
const inventoryFile=process.env.SITE_INVENTORY || path.join(here,'data/inventory.json');
const sectionInventoryFile=process.env.SITE_SECTION_INVENTORY || path.join(here,'data/section-inventory.json');
const catalogueInventoryFile=process.env.SITE_INTEGRATION_CATALOGUE_INVENTORY || path.join(here,'data/integration-catalogue-inventory.json');
const contentDir=process.env.SITE_CONTENT_DIR || path.join(here,'content');
const dist=path.resolve(process.env.SITE_DIST_DIR || path.join(here,'dist'));
if (dist === path.parse(dist).root || dist === here || [contentDir, path.dirname(inventoryFile), path.dirname(sectionInventoryFile), path.dirname(catalogueInventoryFile)].some(d => path.resolve(d) === dist || path.resolve(d).startsWith(dist+path.sep))) throw new Error('Unsafe build destination.');
const E=escapeHTML;
const checkErr=[];
const inventory=JSON.parse(await fs.readFile(inventoryFile,'utf8'));
const typescriptInventory=typescriptGuideInventory(inventory);
const sections=[];
const pages=[];
const typescriptSections=[];
const typescriptPages=[];
const sourceMap=new Map();
const seen=new Set();
const statusValues = new Set(['translated','partial','guide','original']);
const slugOK = /^[A-Za-z0-9][A-Za-z0-9_-]*(?:\/[A-Za-z0-9][A-Za-z0-9_-]*)*$/;
function sourceURL(value) {
  try {
    const url=new URL(value);
    if (!['docs.langchain.com','python.langchain.com','reference.langchain.com'].includes(url.hostname) || url.protocol !== 'https:' || url.username || url.password) return '';
    return url.href;
  } catch {return '';}
}
async function dataPage(input, group, guideLanguage) {
  if (!slugOK.test(input.slug)) throw new Error('Invalid page slug: '+input.slug);
  if (seen.has(input.slug)) throw new Error('Duplicate page: '+input.slug);
  seen.add(input.slug);
  const md=await readFileVariants(input.slug);
  const [meta, body] = md !== null ? readFrontmatter(md) : [{},''];
  const title = meta.title || meta.titleEn || input.title || input.slug;
  const titleZh = meta.titleZh || meta.title_zh || input.titleZh || '';
  const source = sourceURL(input.source||meta.source);
  if (!source) checkErr.push('Invalid or missing official source: '+input.slug);
  const descriptionBlock = /^([\s\S]*?^# [^\n]+\n+)> (?!\[!|\*\*)([^\n]+)(?:\n{2,}|(?![\s\S]))/m.exec(body);
  const typescript = guideLanguage === TYPESCRIPT_GUIDE;
  const status = md !== null && body.trim() ? (meta.status||(typescript?'original':'translated')) : 'original';
  if (!statusValues.has(status)) throw new Error('Unknown translation status '+status+' in '+input.slug);
  if (typescript && status==='translated' && (sourceURL(meta.source)!==source || !(meta.titleZh || meta.title_zh)))
    checkErr.push('TypeScript translation needs the pinned official URL and a Chinese title: '+input.slug);
  if (status==='translated' && (body.match(/\p{Script=Han}/gu)||[]).length < 20)
    checkErr.push('Very little Chinese text: '+input.slug);
  if (release && status==='translated' && /\b(?:TBD|TODO\s+TRANSLATE|COMING SOON|NOT (?:YET )?TRANSLATED)\b|(?:^|\n)\s*(?:待翻译|待补充)\s*(?:\n|$)/i.test(body))
    checkErr.push('Possible unfinished article: '+input.slug);
  const page = {
    slug:input.slug,title,titleZh,source,status,sectionIndex:group.index,sectionTitle:group.title,
    guideLanguage,pairSlug:input.pairSlug || input.slug,
    description:meta.descriptionZh || (/\p{Script=Han}/u.test(meta.description||'') ? meta.description : '') || descriptionBlock?.[2] || '',
    originalBody:body,
    body: descriptionBlock ? body.slice(0,descriptionBlock.index)+descriptionBlock[1]+body.slice(descriptionBlock.index+descriptionBlock[0].length) : body,
  };
  (typescript ? typescriptPages : pages).push(page);
  if (typescript && status!=='translated') return page;
  for (const u of [page.source,sourceURL(input.sourceMarkdown),sourceURL(meta.source)]) {
    if (!u) continue;
    const p=canonicalPath(new URL(u).pathname);
    if (!sourceMap.has(p)) sourceMap.set(p,page);
  }
  if (page.source && !typescript) {
    const canonical = canonicalPath(new URL(page.source).pathname);
    for (const variant of [canonical.replace(/^\/oss\/python/,'/python'), canonical.replace(/^\/oss\//,'/docs/oss/'), canonicalPath('/oss/python/langchain/'+page.slug)]) {
      if (!sourceMap.has(variant)) sourceMap.set(variant,page);
    }
  }
  return page;
}
async function readFileVariants(slug) {
  for (const variant of [slug,slug.replace(/\/index$/,'')]) {
    for (const extension of ['.md','.mdx']) {
      try { return await fs.readFile(path.join(contentDir,variant+extension),'utf8'); }
      catch (error) {if(error.code!=='ENOENT') throw error;}
    }
  }
  return null;
}
async function sectionData(section, guideLanguage) {
  const allGroups = guideLanguage === TYPESCRIPT_GUIDE ? typescriptSections : sections;
  const group={title:String(section.title||'文档'),titleEn:section.titleEn,index:allGroups.length,items:[],pages:[]};
  allGroups.push(group);
  const localPages = new Map((section.pages||[]).map(p=>[p.slug,p]));
  const children = new Map((section.children||[]).map(c=>[c.title,c]));
  const descriptors = section.items?.length ? section.items : [...localPages.keys()].map(slug=>({type:'page',slug})).concat([...children.keys()].map(title=>({type:'section',title})));
  for (const item of descriptors) {
    if (item.type==='page') {
      if (!localPages.has(item.slug)) throw new Error('Unknown section page: '+item.slug);
      const page=await dataPage(localPages.get(item.slug),group,guideLanguage);
      localPages.delete(item.slug);
      group.items.push({type:'page',page});
      group.pages.push(page);
    } else if (item.type==='section') {
      if (!children.has(item.title)) throw new Error('Unknown subsection: '+item.title);
      const child=await sectionData(children.get(item.title),guideLanguage);
      children.delete(item.title);
      group.items.push({type:'section',group:child});
      group.pages.push(...child.pages);
    } else throw new Error('Unknown item type '+item.type);
  }
  if (localPages.size || children.size) throw new Error('Omitted inventory items in '+group.title);
  return group;
}
const rootGroups=[];
for (const section of inventory.sections || []) rootGroups.push(await sectionData(section,PYTHON_GUIDE));
const typescriptRootGroups=[];
for (const section of typescriptInventory.sections) typescriptRootGroups.push(await sectionData(section,TYPESCRIPT_GUIDE));
if (inventory.pages && (inventory.pages.length !== pages.length || inventory.pages.some(p=>!seen.has(p.slug)))) throw new Error('Flat page inventory and section hierarchy disagree.');
if (typescriptInventory.pages && (typescriptInventory.pages.length !== typescriptPages.length || typescriptInventory.pages.some(p=>!seen.has(p.slug)))) throw new Error('Flat TypeScript guide inventory and section hierarchy disagree.');
const publishedTypeScriptGuides = typescriptPages.filter(page=>page.status==='translated');
const typescriptCoverage = {total:typescriptPages.length,translated:publishedTypeScriptGuides.length,pending:typescriptPages.length-publishedTypeScriptGuides.length};
if (release && !publishedTypeScriptGuides.some(page=>page.pairSlug==='overview')) checkErr.push('The TypeScript language selector requires a translated overview');
if (requireAllTypeScriptGuides && typescriptCoverage.pending) {
  checkErr.push('TypeScript guide translations still pending: '+typescriptPages.filter(page=>page.status!=='translated').map(page=>page.slug).join(', '));
}
const counts = {translated:0,partial:0,guide:0,original:0};
for (const page of pages) counts[page.status]++;
if (release && pages.length!==71) checkErr.push('Expected 71 inventory pages; found '+pages.length);
if (release && pages.some(p=>p.status!=='translated')) checkErr.push('Not fully translated: '+pages.filter(p=>p.status!=='translated').map(p=>p.slug).join(', '));
if (release && pages.some(p=>!p.titleZh)) checkErr.push('Missing Chinese titles: '+pages.filter(p=>!p.titleZh).map(p=>p.slug).join(', '));

function minimal(p) {return {slug:p.slug,zh:p.titleZh||p.title,en:p.title,status:p.status,url:hrefPage(p),section:p.sectionTitle};}
function navSection(g) {return {title:g.title,en:g.titleEn,index:g.index,items:g.items.map(i=>i.type==='page'?{type:'page',...minimal(i.page)}:{type:'section',...navSection(i.group)})};}
const sectionDocs = await loadSectionDocs({inventoryFile:sectionInventoryFile,catalogueInventoryFile,contentDir,guideSources:sourceMap});
const integrationCatalogue = sectionDocs.integrationCatalogue;
const catalogueIndexPage = {
  route:integrationCatalogue.route, slug:integrationCatalogue.route.slice(1,-1),
  title:'Integration details', titleZh:'集成详情目录', description:'浏览官方 Python 集成目录下的详情文档和简体中文翻译进度。',
  product:'integrations', sectionRoot:'/sections/integrations/', sectionTitle:'Python 集成', sectionTrail:[],
};
for (const hub of SECTION_HUBS) {
  const key = canonicalPath(new URL(hub.source).pathname);
  if (!sourceMap.has(key)) sourceMap.set(key,hub);
}
for (const [key,page] of sectionDocs.officialEntries) sourceMap.set(key,page);
sourceMap.set('/oss/python/reference/overview',{route:'/reference/'});
const reference=await loadReference({here,guideSources:sourceMap,contentDir:path.join(contentDir,'reference')});
const resolveReferenceLink = value => resolveReferenceURL(value,reference);

// Resolve anchor-bearing official links only when the translated destination
// provides that anchor. Keep the official URL when the local article lacks it.
const sourceFragments = new Map();
function renderTranslated(page, knownRoutes) {
  const fragments = [];
  const canMapSourceFragment = (mapped, url) => {
    const route = hrefPage(mapped);
    let hash;
    try { hash = decodeURIComponent(url.hash.slice(1)); }
    catch { return false; }
    if (knownRoutes) return knownRoutes.get(route)?.doc?.ids.has(hash) ?? false;
    fragments.push({route,hash});
    return true;
  };
  const doc = markdownToDocument(page.body ?? page.originalBody,{
    ...page,resolveReferenceLink,canMapSourceFragment,
    integrationCatalogueAliases:/^https:\/\/docs\.langchain\.com\/oss\/javascript\//u.test(page.source || '') ? undefined : integrationCatalogue.sourceAliases,
  },sourceMap);
  if (!knownRoutes) sourceFragments.set(page.slug, fragments);
  return doc;
}
const hubs=await loadSectionHubs({contentDir,sourceMap,resolveReferenceLink,preferMapped:true,renderDocument:renderTranslated});
const guideDocuments=[...pages,...publishedTypeScriptGuides].map(page=>({page,doc:page.status==='original'?null:renderTranslated(page)}));
const sectionDocuments=[...sectionDocs.pages,...integrationCatalogue.pages].map(page=>({page,doc:renderTranslated(page)}));
const missingAnchors = [];
const allDocuments = [...guideDocuments,...hubs,...sectionDocuments,
  ...reference.entries.map(entry=>({page:{slug:'reference/'+entry.language+'/'+entry.slug,route:entry.url},doc:entry.doc}))];
const routeMap=new Map(allDocuments.map(record=>[hrefPage(record.page),record]));
if (routeMap.has(catalogueIndexPage.route)) throw new Error('Duplicate route for the integration catalogue index');
routeMap.set(catalogueIndexPage.route,{page:catalogueIndexPage,doc:null});
for (const record of [...guideDocuments,...hubs,...sectionDocuments]) {
  if (sourceFragments.get(record.page.slug)?.some(({route,hash})=>!routeMap.get(route)?.doc?.ids.has(hash))) {
    record.doc=renderTranslated(record.page,routeMap);
  }
}
const docs=new Map(guideDocuments.map(({page,doc})=>[page.slug,doc]));
const guidePairs = {python:new Map(pages.map(page=>[page.pairSlug,page])),typescript:new Map(typescriptPages.map(page=>[page.pairSlug,page]))};
for (const {page} of guideDocuments) page.guideChoices=guideChoices(page,guidePairs,docs);
const searchRecords = documents => documents.map(({page,doc})=>({
  ...minimal(page),description:page.description,text:doc?.text||'',code:doc?.code||'',headings:doc?.toc||[],
}));
const search=searchRecords([...guideDocuments.filter(({page})=>page.guideLanguage===PYTHON_GUIDE),...hubs,...sectionDocuments]);
const typescriptSearch=searchRecords(guideDocuments.filter(({page})=>page.guideLanguage===TYPESCRIPT_GUIDE));
for (const {page,doc} of sectionDocuments) {
  if ((doc.text.match(/\p{Script=Han}/gu)||[]).length < 20) checkErr.push('Missing Chinese prose after rendering: '+page.slug);
}
if (requireAllSections && sectionDocs.pending.length) checkErr.push('Section translations still pending: '+sectionDocs.pending.map(p=>p.slug).join(', '));
if (requireAllIntegrationCatalogue && integrationCatalogue.report.pending) {
  checkErr.push('Integration catalogue translations still pending: '+integrationCatalogue.report.pending);
}
if (requireAllIntegrationCatalogue && integrationCatalogue.report.linkedWithoutPinnedSource) {
  checkErr.push('Integration catalogue links still lack pinned source: '+integrationCatalogue.report.linkedWithoutPinnedSource);
}
for (const route of referenceDirectoryRoutes(reference)) {
  if (!routeMap.has(route)) routeMap.set(route,{page:{slug:route.slice(1,-1),route},doc:null});
}
if (requireAllReference) {
  for (const {label,listed,pending} of reference.report.languages) {
    if (listed===null) checkErr.push(`No pinned API reference coverage inventory for ${label}`);
    else if (pending>0) checkErr.push(`API reference translations still pending for ${label}: ${pending}`);
  }
}
if (release) {
  for (const [key,,,url] of productNavigation) if (!routeMap.has(url)) checkErr.push(`Missing Chinese navigation destination: ${key} (${url})`);
  for (const href of javascriptReferenceSidebarLinks(reference)) {
    const [route,fragment]=href.split('#',2);
    const target=routeMap.get(route);
    if(!target || (fragment && !target.doc?.ids.has(decodeURIComponent(fragment))))
      checkErr.push(`Missing Chinese JavaScript sidebar destination: ${href}`);
  }
  for (const {page} of guideDocuments) for (const choice of page.guideChoices) {
    if (!routeMap.has(choice.href.split('#',1)[0])) checkErr.push(`Missing Chinese ${choice.label} guide destination on ${page.slug}: ${choice.href}`);
  }
  if (!reference.entries.length) checkErr.push('Reference dictionary has no Chinese API entries');
}
for (const {page,doc} of allDocuments) {
  if (!doc) continue;
  const prose=doc.html.replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi,' ');
  if (/\[(?:tab|accordion|card)\]/u.test(prose)) {
    checkErr.push('Unrendered documentation component marker on '+page.slug);
  }
  for (const asset of doc.assets) {
    try {
      const target=path.join(here, decodeURIComponent(asset.slice(1)));
      if (!(await fs.stat(target)).isFile()) throw new Error();
    } catch { checkErr.push(`Missing local asset on ${page.slug}: ${asset}`); }
  }
  for (const match of doc.html.matchAll(/ href="((?:\/(?:docs|sections|reference)\/|#)[^"]*)"/g)) {
    const href=match[1].replaceAll('&amp;','&');
    const [to, hash] = href.split('#',2);
    const base = to.split('?')[0];
    const target = base ? routeMap.get(base) : {page,doc};
    if (!target) {
      checkErr.push(`Invalid local article link on ${page.slug}: ${href}`);
      continue;
    }
    if (hash && target.doc) {
      let id=hash;
      try {id=decodeURIComponent(hash);} catch {}
      if (!target.doc.ids.has(id)) missingAnchors.push({from:page.slug,to:target.page.slug,anchor:id});
    }
  }
}

const report = {
  total: pages.length, counts, upstreamCommit:inventory.commit||null, upstreamRepo:inventory.repo||null,
  sectionHubs:hubs.length, sectionDocumentation:sectionDocs.report, pendingSectionPages:sectionDocs.pending, reference:reference.report,
  typescriptGuides:typescriptCoverage, pendingTypeScriptGuides:typescriptPages.filter(page=>page.status!=='translated').map(page=>({slug:page.slug,source:page.source})),
  integrationCatalogue:integrationCatalogue.report, pendingIntegrationCataloguePages:integrationCatalogue.pending,
  pages:pages.map(p=>({slug:p.slug,status:p.status,source:p.source})),
  issues:[...new Set(checkErr)],
  missingAnchors,
};
const reportFile=path.join(here,'build-report.json');
await fs.writeFile(reportFile,JSON.stringify(report,null,2)+'\n');
if (release && (checkErr.length || missingAnchors.length)) {
  console.error(JSON.stringify({counts,sectionDocumentation:sectionDocs.report,integrationCatalogue:integrationCatalogue.report,reference:reference.report.languages,errors:report.issues,missingAnchors},null,2));
  process.exit(1);
}

const staged=await fs.mkdtemp(path.join(path.dirname(dist),'.langchain-stage-'));
try {
  const assetsDir=path.join(staged,'assets');
  const write=(relative,content)=>fs.writeFile(path.join(staged,relative),content);
  await fs.mkdir(assetsDir,{recursive:true});
  try { await fs.cp(path.join(here,'assets'),assetsDir,{recursive:true}); } catch (e) { if (e.code!=='ENOENT') throw e; }
  for (const file of ['styles.css','documentation-cards.css','documentation-tabs.js','documentation-diagrams.js','app.js','search-core.mjs']) await fs.copyFile(path.join(here,'src',file),path.join(assetsDir,file));
  // New pages must not receive a cached, legacy app expecting inline search.
  // Continue serving app.js for older HTML: the new code accepts both shapes.
  await fs.copyFile(path.join(here,'src','app.js'),path.join(staged, APP_SCRIPT_HREF.slice(1)));
  // Keep v31 HTML working while new HTML receives its exact syntax palette.
  const {css:syntaxStyles,href:syntaxStylesHref}=renderSyntaxStylesheet(await fs.readFile(path.join(here,'src','syntax.css'),'utf8'));
  await write(syntaxStylesHref.slice(1),syntaxStyles);
  await fs.appendFile(path.join(assetsDir,'styles.css'), '\n'+syntaxStyles);
  for (const componentStyle of ['documentation-accordions.css','documentation-tabs.css','documentation-diagrams.css','model-capabilities.css'])
    await fs.appendFile(path.join(assetsDir,'documentation-cards.css'), '\n'+await fs.readFile(path.join(here,'src',componentStyle),'utf8'));
  await fs.copyFile(path.join(here,'LICENSE.upstream'),path.join(staged,'license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-upstream'),path.join(staged,'reference-license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-langsmith-python'),path.join(staged,'reference-license-langsmith-python.txt'));
  for (const year of ['2023','2024']) {
    await fs.copyFile(path.join(here,'LICENSE.reference-langchain-packages-'+year),path.join(staged,'reference-langchain-packages-'+year+'-license.txt'));
  }
  await fs.copyFile(path.join(here,'LICENSE.reference-langgraph'),path.join(staged,'reference-langgraph-license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-langgraph-supervisor'),path.join(staged,'reference-langgraph-supervisor-license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-langgraphjs'),path.join(staged,'reference-langgraphjs-license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-langchain-angular'),path.join(staged,'reference-langchain-angular-license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-langchain-vue'),path.join(staged,'reference-langchain-vue-license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-langgraph-sdk-js'),path.join(staged,'reference-langgraph-sdk-js-license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-deepagentsjs'),path.join(staged,'reference-deepagentsjs-license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-deepagents'),path.join(staged,'reference-deepagents-license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-langsmith-java'),path.join(staged,'reference-langsmith-java-license.txt'));
  await fs.copyFile(path.join(here,'LICENSE.reference-langsmith-go'),path.join(staged,'reference-langsmith-go-license.txt'));
  await write(iconSpriteFile,iconSprite);
  await write('favicon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#176456"/><path d="M13 10l1.4-1.4a4.5 4.5 0 016.4 6.4l-3.6 3.6a4.5 4.5 0 01-6.4 0m8.2 3.4l-1.4 1.4a4.5 4.5 0 01-6.4-6.4l3.6-3.6a4.5 4.5 0 016.4 0" stroke="#fff" fill="none" stroke-width="1.8" stroke-linecap="round"/></svg>');
  const pythonHome=pages.find(p=>p.slug==='overview');
  await write('index.html',renderHome({sections:rootGroups, counts, page:pythonHome, doc:docs.get('overview'), next:pages[1], syntaxStylesHref, guideChoices:guideChoices(pythonHome,guidePairs,docs,'/')}));
  await write('404.html',frame({title:'找不到页面 · LangChain 中文文档',description:'找不到页面',groups:rootGroups,syntaxStylesHref,guideChoices:guideChoices(null,guidePairs,docs),body:'<div class="main-layout"><main class="doc-main" id="main-content"><h1>找不到页面</h1><p>可以从<a href="/#catalog">文档目录</a>重新查找。</p></main></div>'}));
  await write('assets/nav.json',JSON.stringify(rootGroups.map(navSection)));
  await write('assets/search.json',JSON.stringify(search));
  await write('assets/search-typescript.json',JSON.stringify(typescriptSearch));
  await write('assets/build.json',JSON.stringify({total:pages.length,counts,sourceCommit:inventory.commit||null,sectionDocumentation:sectionDocs.report,integrationCatalogue:integrationCatalogue.report,typescriptGuides:typescriptCoverage}));
  for (const [guides,groups] of [[pages,rootGroups],[publishedTypeScriptGuides,typescriptRootGroups]]) {
    for (const [index,page] of guides.entries()) {
      const doc=docs.get(page.slug);
      const relative=hrefPage(page).slice(1,-1);
      await fs.mkdir(path.join(staged,relative),{recursive:true});
      await write(relative+'/page.md',page.originalBody);
      await write(relative+'/index.html',renderDoc({page,html:doc?.html||'',toc:doc?.toc||[],prev:guides[index-1],next:guides[index+1],groups,syntaxStylesHref,typescriptCoverage}));
    }
  }
  for (const {page,doc} of hubs) {
    const relative = hrefPage(page).slice(1,-1);
    const sectionNav = sectionDocs.sections.get(page.product);
    await fs.mkdir(path.join(staged,relative),{recursive:true});
    await write(relative+'/page.md',page.originalBody);
    await write(relative+'/index.html',renderDoc({
      page,html:doc.html,toc:doc.toc,sectionNav,groups:rootGroups,syntaxStylesHref,before:renderSectionDirectory(sectionNav),
    }));
  }
  const catalogueRelative = catalogueIndexPage.route.slice(1,-1);
  await fs.mkdir(path.join(staged,catalogueRelative),{recursive:true});
  await write(catalogueRelative+'/index.html',renderDoc({
    page:catalogueIndexPage,html:'',toc:[],sectionNav:sectionDocs.sections.get('integrations'),
    groups:rootGroups,syntaxStylesHref,before:renderIntegrationCatalogue(integrationCatalogue),
  }));
  const catalogueMarkdown = [
    '# 集成详情目录', '', catalogueIndexPage.description, '',
    `已译 ${integrationCatalogue.report.translated} / ${integrationCatalogue.report.total} 篇。`, '',
    ...integrationCatalogue.categories.flatMap(group => [`## ${group.titleZh}`, '', ...group.items.map(page => page.route
      ? `- [${page.titleZh}](${page.route})` : `- ${page.title}（待翻译）`), '']),
  ];
  await write(catalogueRelative+'/page.md',catalogueMarkdown.join('\n'));
  const neighbors = new Map();
  for (const section of sectionDocs.sections.values()) {
    const local = section.pages.filter(page=>page.status==='translated' && !page.reused);
    local.forEach((page,i)=>neighbors.set(page.slug,{prev:local[i-1],next:local[i+1]}));
  }
  for (const {page,doc} of sectionDocuments) {
    const relative = hrefPage(page).slice(1,-1);
    await fs.mkdir(path.join(staged,relative),{recursive:true});
    await write(relative+'/page.md',page.originalBody);
    await write(relative+'/index.html',renderDoc({
      page,html:doc.html,toc:doc.toc,sectionNav:sectionDocs.sections.get(page.product),groups:rootGroups,syntaxStylesHref,...neighbors.get(page.slug),
      before:integrationCatalogue.parents.has(page.source) ? renderIntegrationCatalogueHint(integrationCatalogue) : '',
    }));
  }
  await writeReference({reference,staged,here,syntaxStylesHref});
  await fs.rm(dist,{recursive:true,force:true});
  await fs.rename(staged,dist);
} catch(error) {
  await fs.rm(staged,{recursive:true,force:true});
  throw error;
}
console.log(JSON.stringify({dist,total:pages.length,counts,typescriptGuides:typescriptCoverage,sections:hubs.length,sectionDocumentation:sectionDocs.report,integrationCatalogue:integrationCatalogue.report,reference:reference.report,issues:report.issues.length,missingAnchors:missingAnchors.length},null,2));
