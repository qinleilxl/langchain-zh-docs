import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeHTML as E, icons, stylesheetLinks, APP_SCRIPT_HREF } from './template.mjs';
import { markdownToDocument, readFrontmatter } from './markdown.mjs';
import { referenceCategory, referenceCategoryAnchorIds } from './reference-category.mjs';
import { coreReferenceOverview } from './reference-core-overview.mjs';
import { referenceSymbolProfile, linkReferenceSignature } from './reference-symbol-profile.mjs';
import { referenceModuleMembers, renderReferenceModuleCards, renderReferenceModuleContents } from './reference-module-members.mjs';
import { referenceLanguagePicker, referenceLanguageIcon, referenceLanguageLabel } from './reference-language-picker.mjs';
import { javascriptSidebarProduct, javascriptSidebarHome, javascriptSidebarHomeAvailable,
  prepareJavascriptSidebar, renderJavascriptSidebarGroups } from './reference-javascript-sidebar.mjs';
import { REFERENCE_HOME as referenceURL, REFERENCE_UPSTREAM, REFERENCE_LANGUAGES, loadReferenceInventory,
  officialReferenceURL, officialReferencePath, localReferencePath, packagePrefix, referenceLanguage,
  referenceSourcePath, validReferenceSlug, hasCanonicalReferenceLanding } from './reference-inventory.mjs';

const project = fileURLToPath(new URL('../', import.meta.url));
const guideURL = '/docs/overview/';
const han = /\p{Script=Han}/u;
const snapshotDate = '2026-11-14';
export const referenceKinds = Object.freeze({package:'包', module:'模块', class:'类', function:'函数', method:'方法', property:'属性', type:'类型', attribute:'字段', exception:'异常', constant:'常量', protocol:'协议', enum:'枚举', variable:'变量', alias:'类型别名', object:'对象', interface:'接口', constructor:'构造函数', namespace:'命名空间', struct:'结构体', field:'字段', accessor:'访问器', endpoint:'端点'});
const structuralKinds = new Set(['package', 'module']);
const knownPackages = Object.freeze({
  langchain: {category:'框架', icon:'chain', description:'构建智能体、接入聊天模型、使用工具及中间件。'},
  'langchain-core': {category:'基础接口', icon:'layers', description:'消息、工具、Runnable、模型与文档的基础类型。'},
  'langgraph.prebuilt': {category:'预构建模块', icon:'code', description:'查阅 LangChain 智能体用到的 LangGraph 工具运行时。'},
});
const glyph = {
  book:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M12 6c-2-2-6-2-9-1v13c3-1 7-1 9 1m0-13c2-2 6-2 9-1v13c-3-1-7-1-9 1m0-13v13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chain:'<svg viewBox="0 0 24 24" width="23" height="23" fill="none" aria-hidden="true"><path d="M10 7.4 12.1 5.3a4.7 4.7 0 0 1 6.6 6.6l-3 3a4.7 4.7 0 0 1-6.6 0m4.9 1.7-2.1 2.1a4.7 4.7 0 0 1-6.6-6.6l3-3a4.7 4.7 0 0 1 6.6 0" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  layers:icons.layers,
  code:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  theme:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><path d="M12 3v2m6.4 1.6L17 8m4 4h-2m-.6 6.4L17 17m-5 4v-2m-6.4-.6L7 17m-4-5h2m.6-5.4L7 8" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/><circle cx="12" cy="12" r="3.4" stroke="currentColor" stroke-width="1.65"/></svg>',
};

async function markdownFiles(dir) {
  let entries;
  try { entries=await fs.readdir(dir,{withFileTypes:true}); }
  catch(error) { if (error.code==='ENOENT') return []; throw error; }
  const items=await Promise.all(entries.sort((a,b)=>a.name.localeCompare(b.name,'en')).map(item=>{
    const full=path.join(dir,item.name);
    if (item.isDirectory()) return markdownFiles(full);
    return item.isFile() && item.name.endsWith('.md') ? [full] : [];
  }));
  return items.flat();
}

const getHash = hash => { try { return decodeURIComponent(hash.slice(1)); } catch { return null; } };

// Official paths are case-sensitive. Only published entries with a matching fragment may be rewritten.
export function resolveReferenceURL(value, reference) {
  const u=officialReferenceURL(value);
  if (!u || !reference) return null;
  const pathname=referenceSourcePath(u.pathname);
  const hash=getHash(u.hash);
  if (hash===null) return null;
  let language=referenceLanguage(pathname.slice(1));
  if (pathname==='/' && !hash) language=referenceLanguage(u.searchParams.get('lang'));
  if (language && !hash && (language.id==='python' || reference.languages.get(language.id).landing || (!hasCanonicalReferenceLanding(language.id) && reference.languages.get(language.id).entries.length))) return language.home;
  const target=reference.aliases.get(pathname+(hash?'#'+hash:''));
  if (target) return target.url+u.search+target.fragment;
  const route=reference.routes.get(pathname);
  if (!route || (hash && !route.anchors.has(hash))) return null;
  return route.url+u.search+u.hash;
}

const attrDecode = value => value.replace(/&(?:amp|quot|lt|gt|#39);/g, m=>({'&amp;':'&','&quot;':'"','&lt;':'<','&gt;':'>','&#39;':"'"})[m]);
function referenceHTMLLinks(html, page, reference) {
  return html.replace(/(\shref=")([^"]*)(")/g,(full,start,escaped,end)=>{
    const href=attrDecode(escaped);
    if (href.startsWith('#')) {
      const hash=getHash(href);
      if (!hash || page.doc.ids.has(hash)) return full;
      return start+E(page.source+href)+end;
    }
    const local=resolveReferenceURL(href,reference);
    return local ? start+E(local)+end : full;
  });
}

const byName = (a,b) => a.title.localeCompare(b.title,'en',{sensitivity:'base',numeric:true}) || a.slug.localeCompare(b.slug,'en');
const structuralFirst = (a,b) => Number(structuralKinds.has(b.kind))-Number(structuralKinds.has(a.kind)) || byName(a,b);
const checkedValue = (value, max, field, file) => {
  if (!value || value.length>max || /[\x00-\x1f\x7f]/.test(value)) throw new Error(`Invalid API reference ${field}: ${file}`);
  return value;
};
async function readJSON(file,fallback) {
  try { return JSON.parse(await fs.readFile(file,'utf8')); }
  catch(error) { if (error.code==='ENOENT') return fallback; throw error; }
}
function codeSourceURL(input) {
  try {
    const u=new URL(input);
    return u.origin==='https://github.com' && !u.username && !u.password && u.pathname.startsWith('/langchain-ai/') ? u.href : '';
  } catch { return ''; }
}
function licenseSourceURL(input) {
  const u=codeSourceURL(input);
  if (!u) return '';
  const rootLicense=/\/blob\/[^/]+\/LICENSE(?:\.[a-z\d]+)?(?:#.*)?$/i;
  // Package-level notices may differ from the monorepo notice. Require an
  // immutable commit and unescaped plain repository path components.
  const packageLicense=/^https:\/\/github\.com\/langchain-ai\/[a-z\d_.-]+\/blob\/[a-f\d]{40}\/(?:[a-z\d_-]+\/)+LICENSE(?:\.[a-z\d]+)?$/i;
  return rootLicense.test(u) || packageLicense.test(u) ? u : '';
}
function collectImports(body, language, last, kind, slug) {
  const imports=new Set();
  if (language==='python') {
    const owner=kind==='method' ? slug.split('/').at(-2) : '';
    for (const match of body.matchAll(/^\s*from\s+([A-Za-z_][\w.]*)\s+import[ ]+([^\r\n#]+)/gm)) {
      const names=match[2].split(',').map(n=>n.trim().split(/[ \t]+/)[0]);
      if (names.includes(last)) imports.add(match[1]+'.'+last);
      if (owner && names.includes(owner)) imports.add(match[1]+'.'+owner+'.'+last);
    }
  } else if (language==='javascript') {
    for (const match of body.matchAll(/\bimport\s+\{([^}]+)\}\s+from\s+['"]([@\w./-]+)['"]/g)) {
      if (match[1].split(',').some(name=>name.trim().split(/\s+/)[0]===last)) imports.add(match[2]+' '+match[2]+'/'+last);
    }
  }
  return [...imports].slice(0,7);
}

function proseHTML(html) {
  return html
    .replace(/<(figure|pre|code|h[1-6]|summary)\b[^>]*>[\s\S]*?<\/\1>/gi,' ')
    .replace(/<[^>]*>/g,' ')
    .replace(/&(?:\w+|#\d+|#x[0-9a-f]+);/gi,' ');
}
function ensureChineseReference(description, doc, slug, legacy) {
  const prose=proseHTML(doc.html);
  const chineseCount=prose.match(/\p{Script=Han}/gu)?.length ?? 0;
  // Some upstream methods have a single short sentence. Keep the review
  // status and punctuation checks without forcing filler into those entries.
  const min=legacy ? 1 : 8;
  if (!han.test(description) || chineseCount<min || (!legacy && !/[。！？；：]/u.test(prose))) throw new Error(`Missing Chinese reference content: ${slug}`);
  if (/(?:^|\n)\s*(?:#{1,6}\s*|>\s*|[-*]\s*)?(?:TODO(?:\s+TRANSLATE)?|TBD|COMING SOON|NOT (?:YET )?TRANSLATED|待翻译|待补充|待审核|暂无译文)[。！.!]?\s*(?:\n|$)/iu.test(prose)) throw new Error(`Unfinished Chinese reference content: ${slug}`);
}

export async function loadReference({here=project, guideSources=new Map(), contentDir=path.join(here,'content/reference'), aliasFile=path.join(here,'data/reference-aliases.json'), inventoryFile=path.join(here,'data/reference-inventory.json'), legacyFile=path.join(here,'data/reference-legacy-python.json')}={}) {
  const entries=[], routes=new Map(), aliases=new Map();
  const inventory=await loadReferenceInventory(inventoryFile);
  const legacyInput=await readJSON(legacyFile,[]);
  if (!Array.isArray(legacyInput) || legacyInput.some(slug=>!validReferenceSlug('python',slug))) throw new Error('Invalid legacy Python reference paths');
  const legacySlugs=new Set(legacyInput);
  const languages=new Map(REFERENCE_LANGUAGES.map(config=>[config.id,{...config,entries:[],bySlug:new Map(),children:new Map(),packages:[],packageMap:new Map()}]));
  for (const file of await markdownFiles(contentDir)) {
    const relative=path.relative(contentDir,file).split(path.sep).join('/').slice(0,-3);
    const slash=relative.indexOf('/');
    const first=slash===-1 ? '' : relative.slice(0,slash);
    const language=languages.get(first) ?? languages.get('python');
    const slug=language.id===first ? relative.slice(slash+1) : relative;
    const landing=first===language.id && slug==='_landing';
    if (landing && !hasCanonicalReferenceLanding(language.id)) throw new Error(`API reference language has no canonical landing source: ${relative}`);
    const legacy=language.id==='python' && relative===slug && legacySlugs.has(slug);
    if (!validReferenceSlug(language.id,slug)) throw new Error(`Invalid reference file path: ${relative}`);
    const [meta, rawBody]=readFrontmatter(await fs.readFile(file,'utf8'));
    if (['draft','partial','pending'].includes(meta.status)) {
      if (legacy) throw new Error(`Previously published reference cannot be moved to draft: ${relative}`);
      continue;
    }
    if (meta.status!=='translated' && !(!meta.status && legacy)) throw new Error(`Reference file requires status: translated after review, or an explicit draft status: ${relative}`);
    const source=officialReferenceURL(meta.source);
    const official=landing ? '/'+language.id : officialReferencePath(language.id,slug);
    if (!source || referenceSourcePath(source.pathname)!==official || source.hash || source.search) throw new Error(`Reference filename and official URL disagree: ${relative}`);
    if (routes.has(official)) throw new Error(`Duplicate reference route: ${official}`);
    const title=checkedValue(meta.title,220,'title',relative);
    const kind=meta.kind?.toLowerCase();
    if (!Object.hasOwn(referenceKinds,kind)) throw new Error(`Unrecognized API reference kind: ${relative}`);
    const description=checkedValue(meta.descriptionZh,500,'descriptionZh',relative);
    const last=slug.split('/').at(-1);
    const qualifiedName=meta.qualifiedName ? checkedValue(meta.qualifiedName,360,'qualifiedName',relative) : '';
    const codeSource=meta.codeSource ? codeSourceURL(meta.codeSource) : '';
    if (meta.codeSource && !codeSource) throw new Error(`Invalid GitHub source URL: ${relative}`);
    const licenseSource=meta.licenseSource ? licenseSourceURL(meta.licenseSource) : '';
    if (meta.licenseSource && !licenseSource) throw new Error(`Invalid GitHub license URL: ${relative}`);
    const version=meta.version ? checkedValue(meta.version,80,'version',relative) : '';
    const since=meta.since ? checkedValue(meta.since,35,'since version',relative) : '';
    if (since && !/^v?\d+(?:\.\d+){0,3}$/.test(since)) throw new Error(`Invalid since version: ${relative}`);
    const sourceDate=meta.sourceDate || (legacy ? snapshotDate : inventory?.snapshot || snapshotDate);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(sourceDate)) throw new Error(`Invalid API reference source date: ${relative}`);
    const pkg=landing ? '' : packagePrefix(slug);
    const doc=markdownToDocument(rawBody,{slug:'reference/'+language.id+'/'+slug,source:source.href},guideSources);
    ensureChineseReference(description,doc,relative,legacy);
    if (doc.ids.has('zh-reference-entries')) throw new Error(`Reserved API reference anchor: ${relative}`);
    const entry={slug,pkg,title,kind,description,qualifiedName,codeSource,licenseSource,version,since,sourceDate,source:source.href,official,landing,language:language.id,url:landing?language.home:localReferencePath(language.id,slug),last,doc,rawBody,imports:collectImports(rawBody,language.id,last,kind,slug)};
    for (const id of referenceCategoryAnchorIds(entry,language)) doc.ids.add(id);
    if (entry.language==='python' && entry.slug==='langchain/overview') doc.ids.add('langchain-reference');
    entries.push(entry);
    language.entries.push(entry);
    if (landing) language.landing=entry;
    else language.bySlug.set(slug,entry);
    routes.set(official,{url:entry.url,anchors:doc.ids});
  }
  const aliasInput=await readJSON(aliasFile,{});
  if (!aliasInput || Array.isArray(aliasInput) || typeof aliasInput!=='object') throw new Error('Expected an object in reference-aliases.json');
  for (const [from,to] of Object.entries(aliasInput)) {
    if (typeof to!=='string' || !from.startsWith('/') || !to.startsWith('/')) throw new Error(`Invalid reference alias for ${from}`);
    const original=new URL(REFERENCE_UPSTREAM+from), mapped=new URL(REFERENCE_UPSTREAM+to);
    const originalPath=referenceSourcePath(original.pathname), mappedPath=referenceSourcePath(mapped.pathname);
    const [,id,...parts]=originalPath.split('/');
    if (!referenceLanguage(id) || !validReferenceSlug(id,parts.join('/')) || !mappedPath.startsWith('/'+id+'/')) throw new Error(`Invalid reference alias language or path for ${from}`);
    const originalHash=getHash(original.hash), mappedHash=getHash(mapped.hash);
    const route=routes.get(mappedPath);
    if (originalHash===null || mappedHash===null || original.search || mapped.search || !route || (mappedHash && !route.anchors.has(mappedHash))) throw new Error(`Unpublished reference alias target for ${from}: ${to}`);
    const key=originalPath+(originalHash?'#'+originalHash:'');
    if (aliases.has(key)) throw new Error(`Duplicate reference alias for ${from}`);
    aliases.set(key,{url:route.url,fragment:mapped.hash});
  }
  for (const language of languages.values()) {
    const groups=new Map();
    for (const entry of language.entries) {
      if (entry.landing) continue;
      let prefix=entry.slug;
      while (prefix.includes('/')) {
        prefix=prefix.slice(0,prefix.lastIndexOf('/'));
        if (prefix.length<entry.pkg.length) break;
        if (language.bySlug.has(prefix)) { entry.parent=language.bySlug.get(prefix); break; }
      }
      const key=entry.parent?.slug ?? '';
      if (!language.children.has(key)) language.children.set(key,[]);
      language.children.get(key).push(entry);
      if (!groups.has(entry.pkg)) groups.set(entry.pkg,[]);
      groups.get(entry.pkg).push(entry);
    }
    for (const list of language.children.values()) list.sort(structuralFirst);
    language.packages=[...groups].map(([id,list])=>{
      const root=language.bySlug.get(id);
      const versions=[...new Set(list.map(e=>e.version).filter(Boolean))];
      const version=root?.version || (versions.length===1 ? versions[0] : '');
      return {id,root,list:list.sort(structuralFirst),rootChildren:list.filter(entry=>!entry.parent),version,...(language.id==='python'&&Object.hasOwn(knownPackages,id)?knownPackages[id]:{category:language.label+' 包',icon:'code',description:root?.description || '浏览此包已收录的中文参考条目。'})};
    }).sort((a,b)=>a.id.localeCompare(b.id,'en'));
    language.packageMap=new Map(language.packages.map(pkg=>[pkg.id,pkg]));
    const listed=inventory?.routes.get(language.id);
    const translated=listed ? language.entries.filter(entry=>listed.has(entry.official)).length : null;
    language.coverage={
      id:language.id,label:language.label,listed:listed?.size ?? null,translated,
      pending:listed ? listed.size-translated : null,published:language.entries.length,
      unlistedPublished:listed ? language.entries.length-translated : null,
    };
  }
  const productLinks=new Map([...languages.values()].map(language=>[
    language.id,Object.fromEntries(refProducts.map(product=>[product.id,localProductLink(product,language)])),
  ]));
  for (const language of languages.values()) language.productLinks=productLinks;
  const javascript=languages.get('javascript');
  javascript.sidebar=prepareJavascriptSidebar(javascript,aliases);
  const primary=languages.get('python');
  const report={snapshot:inventory?.snapshot||snapshotDate,total:entries.length,
    packages:primary.packages.map(p=>({id:p.id,count:p.list.length,version:p.version||null})),
    kinds:Object.fromEntries(Object.keys(referenceKinds).map(k=>[k,entries.filter(e=>e.kind===k).length]).filter(pair=>pair[1])),
    aliases:aliases.size,inventorySource:inventory?.source||null,languages:[...languages.values()].map(language=>language.coverage)};
  const reference={entries,bySlug:primary.bySlug,routes,aliases,children:primary.children,packages:primary.packages,languages,report};
  for (const entry of entries) entry.doc.html=referenceHTMLLinks(entry.doc.html,entry,reference);
  return reference;
}

const nameBadge = kind => `<span class="ref-kind ref-kind-${E(kind)}">${E(referenceKinds[kind])}</span>`;
const currentLink = condition => condition ? ' aria-current="page"' : '';
const strongPath = value => `<bdi><code>${E(value)}</code></bdi>`;
const sourceAction = (label, url, className='ref-link') => `<a class="${className}" href="${E(url)}">${E(label)}${icons.external}</a>`;
const searchButton = (language,extra='') => `<button type="button" class="search-open ${extra}" data-search-open aria-label="搜索 ${language.label} API 参考">${icons.search}<span>搜索 API 文档…</span><kbd>⌘K</kbd></button>`;
const refIcon = referenceLanguageIcon;


const PACKAGE_PREVIEW=16;
const NAV_PREVIEW=16;
const MEMBER_PREVIEW=36;
const CATALOG_PAGE_SIZE=60;
const countText = n => `${n} 个条目`;
const catalogPath = (language,pkg,number=1) => `${referenceURL}_catalog/${language.id}/${pkg?'p/'+pkg+'/':''}${number===1?'':'n/'+number+'/'}`;

const refSvg=(body,size=17)=>`<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const gitIcon = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><path d="M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.3a2.9 2.9 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.5 7a4.3 4.3 0 0 0-.2-3.3s-1-.3-3.4 1.3a12 12 0 0 0-6 0C6.6 3.4 5.5 3.7 5.5 3.7A4.3 4.3 0 0 0 5.3 7 4.7 4.7 0 0 0 4 10.5c0 4.7 2.8 5.7 5.5 6a2.9 2.9 0 0 0-.8 2.2V22" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const refMoon=refSvg('<path d="M20.6 15.1A8.8 8.8 0 0 1 9 3.4a8.8 8.8 0 1 0 11.6 11.7z"/>');
const refFolder=refSvg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>');
const refTocIcons={
  overview:refFolder,
  module:refFolder,
  export:refFolder,
  interface:refSvg('<path d="M5 4h14v16H5z M9 8h6m-6 4h6m-6 4h4"/>'),
  class:refSvg('<path d="m12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10"/>'),
  function:glyph.code,
  type:refSvg('<path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4z M10 10h4m-2 0v7"/>'),
  constant:icons.hash,
};
const refProducts=[
  {id:'deepagents',label:'Deep Agents',pkg:'deepagents',py:'deepagents',js:'deepagents'},
  {id:'langchain',label:'LangChain',pkg:'langchain',py:'langchain/overview',js:'langchain'},
  {id:'langgraph',label:'LangGraph',pkg:'langgraph',py:'langgraph/overview',js:'langchain-langgraph'},
  {id:'integrations',label:'Integrations',pkg:'integrations',py:'integrations/overview',js:'langchain-community'},
  {id:'langsmith',label:'LangSmith',pkg:'langsmith',py:'langsmith',js:'langsmith'},
];
const pythonLangChainRows=[
  ['langchain','概览','Overview'],
  ['langchain/agents','智能体','Agents','/docs/agents/'],
  ['langchain/middleware','中间件','Middleware'],
  ['langchain/models','模型','Models','/docs/models/'],
  ['langchain/messages','消息','Messages','/docs/messages/'],
  ['langchain/tools','工具','Tools'],
  ['langchain/embeddings','嵌入','Embeddings','/docs/retrieval/'],
];
// Verified against the rendered Python sidebar at
// https://reference.langchain.com/python/langchain-core (2026-11-15).
// Category routes can differ from raw Python module paths.
const pythonCoreRows=[
  ['langchain-core','概览','Overview'],
  ['langchain-core/caches','缓存','Caches'],
  ['langchain-core/callbacks','回调','Callbacks'],
  ['langchain-core/documents','文档','Documents'],
  ['langchain-core/document-loaders','文档加载器','Document loaders'],
  ['langchain-core/embeddings','嵌入','Embeddings'],
  ['langchain-core/exceptions','异常','Exceptions'],
  ['langchain-core/language-models','语言模型','Language models'],
  ['langchain-core/serialization','序列化','Serialization'],
  ['langchain-core/output-parsers','输出解析器','Output parsers'],
  ['langchain-core/prompts','提示词','Prompts'],
  ['langchain-core/rate-limiters','限流器','Rate limiters'],
  ['langchain-core/retrievers','检索器','Retrievers'],
  ['langchain-core/runnables','可运行对象','Runnables'],
  ['langchain-core/utils','实用工具','Utilities'],
  ['langchain-core/vectorstores','向量存储','Vector stores'],
];
const activeProduct=(pkg,language)=>language.id==='javascript'&&javascriptSidebarProduct(pkg)||
  (language.id==='java'||language.id==='go'||pkg==='langsmith'?'langsmith':
  /^deepagents(?:[.-]|$)/.test(pkg||'')?'deepagents':
  /^(?:@langchain\/)?langgraph(?:[.-]|$)|^langchain-(?:langgraph|react|angular|vue)/.test(pkg||'')?'langgraph':
  pkg==='integrations'||/^(?:@langchain\/|langchain-)(?:openai|anthropic|aws|google|xai|fireworks|community)/.test(pkg||'')?'integrations':'langchain');
const upstreamRef=(language,slug)=>`${REFERENCE_UPSTREAM}${officialReferencePath(language.id,slug)}`;
function localProductLink(product,language) {
  if (language.id==='java'||language.id==='go') return language.bySlug.get('langsmith')?.url || language.home;
  const target=language.id==='python'?product.py:product.js;
  const local=language.bySlug.get(target);
  if(local) return local.url;
  if(language.id==='javascript' && javascriptSidebarHomeAvailable(target)) return localReferencePath(language.id,target);
  const packageRoot=language.bySlug.get(product.pkg);
  if(packageRoot) return packageRoot.url;
  if(product.id==='integrations') return '/sections/integrations/';
  if(product.id==='langsmith') return '/docs/observability/';
  if(product.id==='langchain') return language.home;
  const pkg=language.packageMap.get(product.pkg) || language.packages.find(p=>activeProduct(p.id,language)===product.id);
  if(pkg) return catalogPath(language,pkg.id);
  return product.id==='langgraph'?'/sections/langgraph/':'/sections/deep-agents/';
}
function productLink(product,language) {
  const use=product.id!=='langsmith'&&(language.id==='java'||language.id==='go')?'python':language.id;
  return language.productLinks.get(use)[product.id];
}
function refTabs(language,product,extra='') {
  return `<nav class="${extra}" aria-label="项目导航">${refProducts.map(item=>`<a href="${productLink(item,language)}"${item.id===product?' aria-current="true"':''}>${item.label}</a>`).join('')}</nav>`;
}
function refHeader(language,page,product) {
  const ask=refSvg('<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z m2 5h10 m-10 4h6"/>');
  return `<header class="header ref-header"><div class="header-inner"><div class="topbar">
    <div class="header-start"><a class="brand ref-brand" href="${referenceURL}" aria-label="LangChain 中文 API 参考首页"><span class="community-brand">LangChain 中文 API</span></a></div>
    <div class="header-search">${searchButton(language)}</div><div class="header-end">
    <a class="ref-header-link ref-ask-ai" href="https://chat.langchain.com/" title="前往 LangChain 官方 AI 聊天" aria-label="Ask AI：前往 LangChain 官方 AI 聊天" target="_blank" rel="noopener noreferrer">${ask}<span>Ask AI</span></a>
    <a class="ref-header-link ref-github" href="https://github.com/langchain-ai" target="_blank" rel="noopener noreferrer">${gitIcon}<span>GitHub</span></a>
    <a class="ref-header-link ref-header-guide" href="${guideURL}" aria-label="Main Docs：中文主文档">${glyph.book}<span>Main Docs</span>${icons.chevron}</a>
    <details class="dropdown theme-menu"><summary aria-label="切换主题" title="切换主题"><span class="ref-sun">${glyph.theme}</span><span class="ref-moon">${refMoon}</span></summary><div class="dropdown-panel"><button type="button" data-theme-pick="system">跟随系统</button><button type="button" data-theme-pick="light">浅色</button><button type="button" data-theme-pick="dark">深色</button></div></details>
    </div></div>
    ${refTabs(language,product,'product-tabs ref-tabs')}
    <button id="nav-toggle" type="button" class="mobile-breadcrumb" aria-expanded="false" aria-controls="site-sidebar" aria-label="打开参考导航">${icons.menu}<span lang="en">${E(referenceLanguageLabel(language))}</span><span aria-hidden="true">›</span><strong>${E(page?.title || 'API 参考')}</strong></button></div></header>`;
}
const navLabel=(zh,en)=>`<span class="ref-side-label">${E(zh)}${en ? ` <small lang="en">${E(en)}</small>` : ''}</span>`;
function refSidebar(language,page,activePath,activePackage,product) {
  const pythonLangChain=language.id==='python'&&product==='langchain';
  const jsSidebar=language.sidebar;
  const packageLink=(id)=>language.bySlug.get(id)?.url ||
    (language.packageMap.has(id) ? catalogPath(language,id) : upstreamRef(language,id));
  const navItem=([slug,zh,en,guideFallback])=>{
    const local=language.bySlug.get(slug);
    const target=local?.url || guideFallback || upstreamRef(language,slug);
    const title=!local ? ` title="${guideFallback?'查看中文指南':'查看官方英文参考'}"` : '';
    return `<li><a href="${E(target)}"${currentLink(target===activePath)}${title}>${navLabel(zh,en)}</a></li>`;
  };
  const group=(name,rows,expanded,id)=>`<div class="ref-nav-group"${id?` data-nav-package="${id}"${expanded?' data-current':''}`:''}><details${expanded?' open':''}><summary>${name}${icons.chevron}</summary><ul>${rows.join('')}</ul></details></div>`;
  let packageRows='';
  if(jsSidebar) {
    const homeSlug=javascriptSidebarHome(product);
    const projectPath=localReferencePath('javascript',homeSlug);
    const compact=activePath!==projectPath&&activePath!==language.home&&!page?.directory;
    const rows=renderJavascriptSidebarGroups(jsSidebar.groups[product],{activePackage,activePath,compact});
    packageRows=`<div class="ref-js-nav" data-js-nav-product="${E(product)}" data-js-nav-active-package="${E(activePackage||'')}" data-js-nav-path="${E(activePath)}"${compact?` data-js-nav-src="${jsSidebar.assetHref}"`:''}>${rows}</div>`+
      (compact?`<a class="ref-js-nav-fallback" href="${projectPath}" hidden>查看完整项目目录</a><noscript><a href="${projectPath}">查看完整项目目录</a></noscript>`:'');
  } else if(pythonLangChain){
    packageRows=group(navLabel('LangChain'),pythonLangChainRows.map(navItem),!activePackage||activePackage==='langchain','langchain')+
      group(navLabel('核心','LangChain Core'),pythonCoreRows.map(navItem),activePackage==='langchain-core','langchain-core')+
      [['langchain-mcp-adapters','MCP 适配器','MCP Adapters','/docs/mcp/index/'],['langchain-tests','标准测试','Standard Tests','/sections/contribute/standard-tests-langchain/'],['langchain-text-splitters','文本分割器','Text Splitters']].map(([id,zh,en,fallback])=>{
        const target=language.packageMap.has(id)||!fallback?packageLink(id):fallback;
        return `<div class="ref-nav-group"><a href="${target}"${currentLink(target===activePath)}>${navLabel(zh,en)}</a></div>`;
      }).join('')+
      group(navLabel('经典版','LangChain Classic'),[[ 'langchain-classic','概览','Overview' ]].map(navItem),activePackage==='langchain-classic','langchain-classic');
  } else {
    const selected=language.packages.filter(pkg=>activeProduct(pkg.id,language)===product).slice(0,PACKAGE_PREVIEW);
    const selectedPackage=language.packageMap.get(activePackage);
    if(selectedPackage&&!selected.includes(selectedPackage)) selected.push(selectedPackage);
    packageRows=selected.map(pkg=>{
      const packageCatalog=catalogPath(language,pkg.id);
      if(pkg.id!==activePackage) return `<div class="ref-nav-group"><a href="${pkg.root?.url||packageCatalog}">${navLabel(pkg.root?.title||pkg.id)}</a></div>`;
      const candidates=(pkg.root?language.children.get(pkg.root.slug):pkg.rootChildren)||[];
      const preview=[...candidates.slice(0,NAV_PREVIEW),...candidates.slice(NAV_PREVIEW).filter(entry=>entry===page||page?.slug.startsWith(entry.slug+'/'))];
      const options=preview.map(entry=>`<li><a href="${entry.url}"${currentLink(page===entry)}><bdi>${E(entry.title)}</bdi></a></li>`);
      if(pkg.root) options.unshift(`<li><a href="${pkg.root.url}"${currentLink(page===pkg.root)}>${navLabel('概览','Overview')}</a></li>`);
      options.push(`<li><a href="${packageCatalog}"${currentLink(activePath===packageCatalog)}>${navLabel('已收录条目','Package index')}</a></li>`);
      return group(navLabel(pkg.root?.title||pkg.id),options,true);
    }).join('');
  }
  const overview=pythonLangChain?language.bySlug.get('langchain/overview')?.url||language.home:language.home;
  return `<aside id="site-sidebar" class="sidebar ref-sidebar" aria-label="API 参考导航"><nav id="site-nav" class="site-nav ref-sidenav"${pythonLangChain?' data-python-langchain':''} aria-label="${language.label} API 参考目录">
    ${referenceLanguagePicker(language,product,activePath)}
    ${!jsSidebar?`<a class="ref-side-overview" href="${overview}"${currentLink(activePath===overview)}>${navLabel('概览','Overview')}</a>`:''}
    ${packageRows}
    ${!jsSidebar&&language.packages.length?`<div class="ref-nav-group ref-nav-extra"><a href="${catalogPath(language)}"${currentLink(activePath===catalogPath(language))}>${navLabel('全部中文包','All packages')}</a></div>`:''}
    ${refTabs(language,product,'ref-mobile-products')}
    <div class="ref-mobile-products ref-mobile-actions"><a href="https://chat.langchain.com/" target="_blank" rel="noopener noreferrer">Ask AI</a><a href="https://github.com/langchain-ai" target="_blank" rel="noopener noreferrer">GitHub</a><a href="${guideURL}">Main Docs</a></div>
    </nav></aside>`;
}

function refLicense(language,page) {
  if (language.id==='python' && page?.pkg==='deepagents') return '<a href="/reference-deepagents-license.txt">Deep Agents Python MIT 许可</a>';
  if (language.id==='javascript' && page?.pkg==='langchain-angular') return '<a href="/reference-langchain-angular-license.txt">LangChain Angular MIT 许可</a>';
  if (language.id==='javascript' && page?.pkg==='langchain-react') return '<a href="/reference-langgraphjs-license.txt">LangGraph.js MIT 许可</a><a href="/reference-langgraph-sdk-js-license.txt">LangGraph SDK JavaScript MIT 许可</a>';
  if (language.id==='javascript' && page?.pkg==='langchain-langgraph-sdk') return '<a href="/reference-langgraph-sdk-js-license.txt">LangGraph SDK JavaScript MIT 许可</a>';
  if (language.id==='javascript' && page?.pkg==='deepagents') return '<a href="/reference-deepagentsjs-license.txt">Deep Agents JavaScript MIT 许可</a>';
  if (page?.licenseSource) return sourceAction('上游许可',page.licenseSource);
  if (language.id==='python') {
    const langchain='<a href="/reference-license.txt">LangChain MIT 许可</a>';
    const langgraph='<a href="/reference-langgraph-license.txt">LangGraph MIT 许可</a>';
    if (!page) return langchain+langgraph;
    if (page.pkg==='langgraph-supervisor') return '<a href="/reference-langgraph-supervisor-license.txt">LangGraph Supervisor MIT 许可</a>';
    if (/^langgraph(?:[.-]|$)/.test(page.pkg)) return langgraph;
    if (['langchain','langchain-core'].includes(page.pkg)) return langchain;
    return '';
  }
  if (page?.pkg==='langsmith' || page?.landing || (!page && language.packageMap.has('langsmith'))) {
    if (language.id==='java') return '<a href="/reference-langsmith-java-license.txt">LangSmith Java 上游 Apache 2.0 许可</a>';
    if (language.id==='go') return '<a href="/reference-langsmith-go-license.txt">LangSmith Go 上游许可</a>';
  }
  return '';
}
function refFooter(language,page) {
  return `<footer class="footer ref-footer"><p>LangChain ${language.label} API 参考 · 非官方中文译本</p>${sourceAction('官方英文参考',page?.source||language.source)}<a href="${guideURL}">返回中文指南</a>${refLicense(language,page)}</footer>`;
}
function refFrame(language,page,body,{activePath=page?.url||language.home,activePackage=page?.pkg,titlePart=page?.title,home=false,syntaxStylesHref}={}) {
  const title=titlePart?`${titlePart} · LangChain ${language.label} API 参考`:`LangChain ${language.label} API 参考 · 中文`;
  const description=page?.description || `查阅已收录的 LangChain ${language.label} API 中文参考。`;
  const product=activeProduct(activePackage,language);
  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="theme-color" content="#ffffff"><meta name="description" content="${E(description)}"><title>${E(title)}</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><script>try{document.documentElement.dataset.theme=localStorage.getItem('lc-theme')||'system'}catch{}</script>${stylesheetLinks(syntaxStylesHref)}<link rel="stylesheet" href="/assets/reference.css"><script type="module" src="${APP_SCRIPT_HREF}"></script><script type="module" src="/assets/reference.js"></script></head><body data-page="reference"${home?' data-reference-home="true"':''} data-slug="${E(page?.slug||'')}" data-reference-language="${language.id}" data-reference-label="${language.label}" data-search-index="${language.search}"><a class="skip-link" href="#main-content">跳到正文</a>${refHeader(language,page,product)}<div id="sidebar-overlay" class="sidebar-overlay" hidden></div><div class="shell ref-shell">${refSidebar(language,page,activePath,activePackage,product)}${body}</div>${home||page&&!page.landing?`<button type="button" class="ref-quick-search" data-search-open aria-label="搜索中文 API 文档"><span>搜索中文 API 文档…</span><kbd>⌘K</kbd><span class="ref-quick-go">${icons.arrow}</span></button>`:''}<div id="announce" class="visually-hidden" aria-live="polite"></div></body></html>`;
}

function refMeta(version, count) {
  return `<div class="ref-section-meta">${version ? `<span class="ref-meta-chip">包版本 <bdi>${E(version)}</bdi></span>` : ''}${Number.isFinite(count) ? `<span class="ref-meta-chip">${countText(count)}</span>` : ''}</div>`;
}
function landingCards(packages,language,anchors=false) {
  return packages.map(p=>{
    const inner=`<div class="ref-card-top"><span class="ref-card-icon">${glyph[p.icon]}</span><span class="ref-card-type">${E(p.category)}</span>${icons.arrow}</div><h3>${strongPath(p.root?.title||p.id)}</h3><p>${E(p.description)}</p>${refMeta(p.version,p.list.length)}`;
    return `<a class="ref-card"${anchors&&!language.landing?.doc.ids.has('package-'+p.id)?` id="package-${E(p.id)}"`:''} href="${p.root?.url||language.sidebar?.shells.get(p.id)?.url||catalogPath(language,p.id)}">${inner}</a>`;
  }).join('');
}
function symbolRows(list) {
  return list.map(entry=>`<li data-reference-row data-kind="${E(entry.kind)}"><a href="${entry.url}"><div class="ref-symbol-title">${strongPath(entry.title)}${nameBadge(entry.kind)}</div><p>${E(entry.description)}</p><span class="ref-symbol-arrow" aria-hidden="true">${icons.arrow}</span></a></li>`).join('');
}
const featuredNames=['create_agent','createAgent','BaseChatModel','AIMessage','BaseTool','Runnable','StateGraph','HumanMessage','init_chat_model','Document','AgentMiddleware','Client'];
function featuredEntries(language) {
  return featuredNames.map(title=>language.entries.find(e=>e.last===title && !structuralKinds.has(e.kind))).filter(Boolean).slice(0,8);
}
function coverageBlock(language,report) {
  return `<aside class="ref-coverage" id="${language.landing?.doc.ids.has('coverage')?'ref-local-coverage':'coverage'}">${icons.note}<div><h2>中文译文覆盖</h2>
  <ul class="ref-coverage-list">${report.languages.map(item=>`<li><a href="${referenceLanguage(item.id).home}"${item.id===language.id?' aria-current="true"':''}>${item.label}</a><span>${item.listed===null?`中文 ${countText(item.published)} · 尚无范围快照`:`${item.translated.toLocaleString('zh-CN')} / ${item.listed.toLocaleString('zh-CN')} 篇已翻译${item.unlistedPublished?` · 另收录 ${countText(item.unlistedPublished)}`:''}`}</span></li>`).join('')}</ul>
  <p>${report.inventorySource?`统计按 <time datetime="${report.snapshot}">${report.snapshot}</time> 的上游索引和已核实页面去重计算。发现更多页面后，统计范围可能增加。`:'计数仅包含本站发布的中文条目。'}未收录的链接保留官方英文原文入口。</p>
  ${sourceAction('查看完整官方参考',language.source)}</div></aside>`;
}
const refHomeProducts={
  deepagents:{icon:'layers',description:'构建可处理复杂、长时任务的智能体。内置规划、子智能体、虚拟文件系统和长期记忆。'},
  langchain:{icon:'chain',description:'精简而灵活的智能体框架。按需组合模型、工具、提示词与中间件。'},
  langgraph:{icon:'code',description:'为有状态的长时运行智能体提供底层编排，支持持久执行、流式传输、记忆与人工介入。'},
  integrations:{icon:'layers',description:'接入模型提供方、向量存储、检索器及其他组件。'},
  langsmith:{icon:'code',description:'调试、测试和监控大语言模型应用。'},
};
const referenceProjectCard=(product,language)=>{
  const info=refHomeProducts[product.id];
  return `<a class="ref-project-card" href="${E(productLink(product,language))}"><span class="ref-project-icon">${glyph[info.icon]}</span><strong>${E(product.label)}</strong><p>${E(info.description)}</p><span class="ref-project-more">了解更多 ${icons.chevron}</span></a>`;
};
function refHome(language,report,syntaxStylesHref) {
  const featured=featuredEntries(language);
  const packageList=language.packages.length ? `<div class="ref-cards">${landingCards(language.packages.slice(0,PACKAGE_PREVIEW),language,true)}</div>`:'<p class="ref-muted">暂无已审阅的中文包与 API 条目。可通过下方链接查阅对应语言的官方英文参考。</p>';
  const landing=language.landing;
  const hub=language.id==='python'||language.id==='javascript';
  const packagesAnchor=landing?.doc.ids.has('packages')?'ref-local-packages':'packages';
  const languageTabs=(all)=>`<nav class="ref-index-tabs" aria-label="API 参考语言">${REFERENCE_LANGUAGES.filter(item=>all||['python','javascript'].includes(item.id)).map(item=>`<a href="${item.home}"${item.id===language.id?' aria-current="true"':''}>${refIcon(item)}<span lang="en">${E(referenceLanguageLabel(item))}</span></a>`).join('')}</nav>`;
  return refFrame(language,landing,`<div class="main-layout ${hub?'ref-index':'ref-landing'}"><main class="ref-main" id="main-content">
    ${hub?`<section class="ref-index-intro"><h1>API 参考</h1><p>LangChain、LangGraph、Deep Agents、LangSmith 和各类集成的统一 API 参考。按语言浏览软件包，查阅类、函数、类型、参数和示例。</p><p>需要概念、教程或用法指南？<a href="${guideURL}">查看中文主文档</a>。</p></section>
    ${languageTabs(false)}
    <section class="ref-index-section"><h2>开源项目</h2><div class="ref-project-grid">${refProducts.slice(0,3).map(item=>referenceProjectCard(item,language)).join('')}</div></section>
    <section class="ref-index-section"><h2>集成</h2><div class="ref-project-grid">${referenceProjectCard(refProducts[3],language)}</div></section>
    <section class="ref-index-section"><h2>LangSmith</h2>${languageTabs(true)}<div class="ref-project-grid">${referenceProjectCard(refProducts[4],language)}</div></section>`:`<header class="doc-header ref-doc-head"><div class="title-row"><h1>${E(landing?.title||`LangChain ${language.label} API 参考`)}</h1></div><p class="doc-description">${E(landing?.description||`按包浏览已收录的 ${language.label} API 参考。`)}</p></header>${landing?`<div class="prose ref-prose">${landing.doc.html}</div>`:''}${languageTabs(true)}`}
    <section class="ref-home-section" id="${packagesAnchor}"><div class="ref-home-section-head"><div><h2>${language.label} 包与模块</h2><p>按包浏览已收录的中文模块和 API。</p></div><span class="ref-meta-chip">${language.packages.length} 组 · ${countText(language.entries.length)}</span></div>${packageList}${language.packages.length>PACKAGE_PREVIEW?`<p><a class="ref-link" href="${catalogPath(language)}">查看全部中文包 ${icons.arrow}</a></p>`:''}</section>
    ${featured.length?`<section class="ref-home-section" id="${landing?.doc.ids.has('popular-apis')?'ref-local-popular-apis':'popular-apis'}"><div class="ref-home-section-head"><div><h2>常查 API</h2><p>打开已发布的中文参考条目。</p></div></div><ul class="ref-symbol-list ref-featured">${symbolRows(featured)}</ul></section>`:''}
    ${coverageBlock(language,report)}
    ${refFooter(language,landing)}
    </main></div>`,{home:hub,syntaxStylesHref});
}

function refBreadcrumb(page, language, category) {
  const pieces=page.slug.split('/');
  const crumbs=category?.breadcrumbs || [{label:language.label,href:language.home},...pieces.map((piece,i)=>{
    const prefix=pieces.slice(0,i+1).join('/');
    const item=language.bySlug.get(prefix);
    if(item===page) return {label:page.title,symbol:!structuralKinds.has(page.kind)};
    return {label:piece,href:item?.url || (prefix===page.pkg?catalogPath(language,page.pkg):undefined)};
  })];
  return `<nav class="ref-crumbs" aria-label="当前位置"><ol>${crumbs.map(({label,href,symbol},i)=>`<li>${i?icons.chevron:''}${href?`<a href="${E(href)}">${E(label)}</a>`:`<span${i===crumbs.length-1?' aria-current="page"':''}>${symbol?strongPath(label):E(label)}</span>`}</li>`).join('')}</ol></nav>`;
}
function copyActions(page,compact=false) {
  const button=`<button class="copy-page" type="button" data-copy-page="${page.url}page.md">${icons.copy}<span>复制页面</span></button>`;
  if(compact) return `<div class="ref-compact-copy">${button}<a href="${page.url}page.md">查看 Markdown</a>${sourceAction('查看官方英文',page.source)}</div>`;
  return `<div class="doc-actions ref-copy-actions">${button}<details class="dropdown copy-options"><summary aria-label="页面选项">${icons.chevron}</summary><div class="dropdown-panel"><a href="${page.url}page.md">查看 Markdown</a>${sourceAction('查看官方英文',page.source)}${page.codeSource?sourceAction('查看 GitHub 源码',page.codeSource):''}</div></details></div>`;
}
function refTOC(toc,mobile,page,category) {
  const list=toc.length ? `<ul${category?' class="ref-category-toc"':''}>${toc.map(item=>{
    const kind=String(item.kind||'');
    return `<li class="toc-depth-${item.depth||2}"><a href="#${encodeURIComponent(item.id)}"${item.kind ? ` data-toc-kind="${E(kind)}"`:''}>${refTocIcons[kind]||''}<span>${E(item.title)}</span>${Number.isFinite(item.count)?`<span class="ref-rail-count">${item.count}</span>`:''}</a></li>`;
  }).join('')}</ul>` : '';
  if(mobile) return list ? `<div class="ref-mobile-rail"><details class="mobile-toc ref-floating-toc dropdown"><summary aria-label="本页目录" title="本页目录">${icons.list}</summary><div class="dropdown-panel"><p>本页目录</p>${list}${copyActions(page,true)}</div></details></div>` : `<div class="ref-mobile-rail">${copyActions(page)}</div>`;
  return `<aside class="page-toc ref-page-toc" aria-label="本页目录">${copyActions(page)}${list?`<nav><p>本页目录</p>${list}</nav>`:''}</aside>`;
}
function directoryControls(items) {
  const kinds=Object.keys(referenceKinds).filter(k=>items.some(e=>e.kind===k));
  return kinds.length>1?`<div class="ref-directory-filters" aria-label="按 API 类型筛选当前列表" hidden><button type="button" aria-pressed="true" data-reference-filter="">全部</button>${kinds.map(kind=>`<button type="button" aria-pressed="false" data-reference-filter="${E(kind)}">${E(referenceKinds[kind])}</button>`).join('')}</div>`:'';
}
function itemDirectory(page,language) {
  const pkg=language.packageMap.get(page.pkg);
  const items=page===pkg.root ? pkg.list.filter(entry=>entry!==page) : language.children.get(page.slug)||[];
  if (!items.length) return '';
  const visible=items.slice(0,MEMBER_PREVIEW);
  return `<section class="ref-directory" data-reference-directory>
  <div class="ref-directory-head"><h2 id="zh-reference-entries">${page.kind==='package'?'已收录的中文条目':'相关中文条目'}<a href="#zh-reference-entries" class="heading-anchor" aria-label="链接到中文条目">${icons.hash}</a></h2><span class="ref-meta-chip" data-reference-count role="status">${countText(visible.length)}</span></div>
  ${items.length>visible.length?`<p>下方显示前 ${visible.length} 个条目；<a href="${catalogPath(language,page.pkg)}">浏览包内全部中文条目</a>。</p>`:''}
  ${directoryControls(visible)}
  <ul class="ref-symbol-list">${symbolRows(visible)}</ul></section>`;
}
function sameIntro(value,description) {
  const normalize=value=>attrDecode(value).replace(/<[^>]+>/g,'').replaceAll('`','').replace(/\s+/g,' ').trim();
  return normalize(value)===normalize(description);
}
function referenceMarkdown(page) {
  const source=page.rawBody.trim().replace(/^# [^\n]+\n+(?=\S)/,
    title=>sameIntro(title.replace(/^# /,'').replace(/\s+\{#[^}]+\}\s*$/,''),page.title)?'':title);
  const first=source.split(/\n\s*\n/,1)[0];
  const description=first&&sameIntro(first,page.description)?'':page.description;
  return ['# '+page.title,description,source].filter(Boolean).join('\n\n')+'\n';
}
function versionControl(profile) {
  return `<select class="ref-symbol-version ref-version-select" aria-label="选择版本" data-reference-version>
    <option value="">v${E(profile.latest)}（最新）</option>${profile.versions.map(({version})=>`<option value="${E(version)}">v${E(version)} · 新增</option>`).join('')}</select>`;
}
function versionHistory(profile) {
  return `<details class="ref-version-history"><summary>版本记录 ${icons.chevron}</summary>
    <div><p>以下是上游列出的版本记录。本站当前仅收录 v${E(profile.latest)} 对应的内容。</p>
    <ol>${profile.versions.map(({version,date})=>`<li><bdi>v${E(version)}</bdi><span>新增</span><time datetime="${E(date)}">${E(date)}</time></li>`).join('')}</ol></div></details>`;
}
function refSymbol(page,version,reference) {
  const profile=referenceSymbolProfile(page);
  let html=page.doc.html;
  const intro=/^\s*<p>([\s\S]*?)<\/p>\s*/.exec(html);
  if(intro && !/<a\b| id=/.test(intro[1]) && sameIntro(intro[1],page.description)) html=html.slice(intro[0].length);
  // Keep the existing fragment on the section and retain the highlighted
  // signature markup and its copy action.
  html=html.replace(/^(\s*)<h2 id="signature">[\s\S]*?<\/h2>\s*(<figure class="code-block">[\s\S]*?<\/figure>)/,
    (_,space,code)=>`${space}<section class="ref-signature" id="signature" aria-label="签名">${linkReferenceSignature(code,profile,url=>resolveReferenceURL(url,reference),E)}</section>`);
  const symbolToc=page.doc.toc.filter(item=>!profile?.omitExamples||item.id!=='examples');
  if(profile?.omitExamples){
    // Keep the previously published fragment working without showing the
    // translated examples in a parity view where upstream has no examples.
    html=html.replace(/<h2 id="examples">[\s\S]*?(?=<h2 id="|$)/,
      `<aside id="examples" class="ref-markdown-examples">示例保留在<a href="${page.url}page.md">中文 Markdown</a>中。</aside>`);
  }
  const relatedIndex=symbolToc.findIndex(item=>item.id==='related-docs');
  const paramsIndex=symbolToc.findIndex(item=>item.id==='parameters');
  if(relatedIndex>paramsIndex && paramsIndex>=0){
    const relatedStart=html.indexOf('<h2 id="related-docs">');
    const paramsStart=html.indexOf('<h2 id="parameters">');
    if(relatedStart>paramsStart && paramsStart>=0){
      const offset=html.slice(relatedStart+1).search(/<h[234] id="/);
      const relatedEnd=offset<0?html.length:relatedStart+1+offset;
      const related=html.slice(relatedStart,relatedEnd);
      html=html.slice(0,paramsStart)+`<section class="ref-related-docs">${related}</section>`+html.slice(paramsStart,relatedStart)+html.slice(relatedEnd);
      symbolToc.splice(paramsIndex,0,...symbolToc.splice(relatedIndex,1));
    }
  }
  const badges=`<div class="ref-doc-badges">${nameBadge(page.kind)}${profile?versionControl(profile):version?`<span class="ref-meta-chip ref-symbol-version" aria-label="包版本 ${E(version)}">v<bdi>${E(version.replace(/^v/i,''))}</bdi></span>`:''}${page.since?`<span class="ref-symbol-since">自 v<bdi>${E(page.since.replace(/^v/i,''))}</bdi> 起</span>`:''}</div>`;
  const versionNote=profile?`<p class="ref-version-note" role="status" data-reference-version-note data-content-version="${E(profile.latest)}" hidden></p>`:'';
  return {html,toc:symbolToc,badges,versionNote,history:profile?versionHistory(profile):''};
}
function refPythonOverview(page,language,syntaxStylesHref) {
  return refFrame(language,page,`<div class="main-layout ref-detail ref-product-overview"><main class="doc-main ref-main" id="main-content">
    <header class="doc-header ref-doc-head"><nav class="ref-crumbs" aria-label="当前位置"><ol><li><a href="${language.home}">Python</a></li><li>${icons.chevron}<span aria-current="page">LangChain</span></li></ol></nav>
    <div class="title-row"><h1 id="langchain-reference">${E(page.title)}</h1></div></header>
    <div class="prose ref-prose ref-overview-prose">${page.doc.html}</div>
    ${refFooter(language,page)}
    </main></div>`,{syntaxStylesHref});
}
function refModuleMemberDetail(page,language,members,syntaxStylesHref) {
  const {intro,groups}=members;
  const version=page.version.replace(/^v/i,'');
  const since=page.since.replace(/^v/i,'');
  const contents=renderReferenceModuleContents(groups);
  const source=page.codeSource?sourceAction('查看 GitHub 源码',page.codeSource):'';
  const mobile=`<div class="ref-mobile-rail"><details class="mobile-toc ref-floating-toc dropdown"><summary aria-label="本页目录" title="本页目录">${icons.list}</summary><div class="dropdown-panel"><p>本页目录</p>${contents}${copyActions(page,true)}</div></details></div>`;
  const desktop=`<aside class="page-toc ref-page-toc ref-members-rail" aria-label="本页目录">${copyActions(page)}<nav><h3>本页目录</h3>${contents}</nav></aside>`;
  const header=`<header class="doc-header ref-doc-head">${refBreadcrumb(page,language)}
    <div class="ref-doc-badges">${nameBadge(page.kind)}${version?versionControl({latest:version,versions:[]}):''}${since?`<span class="ref-symbol-since" title="首次提供于 v${E(since)}">自 v<bdi>${E(since.split('.').slice(0,2).join('.'))}</bdi> 起</span>`:''}</div>
    <div class="title-row"><h1><bdi>${E(page.title)}</bdi></h1></div><div class="prose ref-members-intro">${intro}</div></header>`;
  const main=`<div class="main-layout doc-layout ref-detail ref-members-detail"><main class="doc-main ref-main" id="main-content">
    ${header}${mobile}${renderReferenceModuleCards(groups)}
    <aside class="ref-source-summary" aria-label="源码与版本">${source}${page.qualifiedName?`<span class="ref-qualified">${strongPath(page.qualifiedName)}</span>`:''}<span class="ref-dim">采集于 <time datetime="${page.sourceDate}">${page.sourceDate}</time></span></aside>
    ${version&&since?`<details class="ref-version-history"><summary>版本记录 ${icons.chevron}</summary><div><p>此模块自 v${E(since)} 起提供，本站当前收录 v${E(version)}。</p>${sourceAction('查看官方版本记录',page.source)}</div></details>`:''}
    <div class="prose ref-prose">${itemDirectory(page,language)}</div>
    <nav class="ref-back"><a href="${page.parent?.url||catalogPath(language,page.pkg)}">${icons.arrow}<span>${page.parent?`返回 ${strongPath(page.parent.title)}`:'浏览包内目录'}</span></a></nav>
    ${refFooter(language,page)}</main>${desktop}</div>`;
  return {html:refFrame(language,page,main,{syntaxStylesHref}),markdown:referenceMarkdown(page)};
}
function refDetail(page,language,reference,syntaxStylesHref) {
  const members=referenceModuleMembers(page,language,url=>resolveReferenceURL(url,reference));
  if (members) return refModuleMemberDetail(page,language,members,syntaxStylesHref);
  const category=referenceCategory(page,language,reference,resolveReferenceURL);
  const pkg=language.packageMap.get(page.pkg);
  const version=page.version||pkg?.version;
  const isProductOverview=language.id==='python'&&page.slug==='langchain/overview';
  const symbol=!category&&!structuralKinds.has(page.kind)?refSymbol(page,version,reference):null;
  const coreOverview=coreReferenceOverview(page,language,refTocIcons,glyph.book,version);
  const directory=category||(coreOverview&&language.id==='javascript')?'':itemDirectory(page,language);
  const toc=category?.toc || coreOverview?.toc || (symbol?.toc||page.doc.toc).concat(directory?[{depth:2,id:'zh-reference-entries',title:page.kind==='package'?'已收录的中文条目':'相关中文条目'}]:[]);
  const main=`<div class="main-layout doc-layout ref-detail${category?' ref-category-detail':symbol?' ref-symbol-detail':coreOverview?' ref-core-overview':''}"><main class="doc-main ref-main" id="main-content">
  <header class="doc-header ref-doc-head">${refBreadcrumb(page,language,category)}
  ${category||coreOverview ? '' : symbol?.badges || `<div class="ref-doc-badges">${nameBadge(page.kind)}${version?`<span class="ref-meta-chip">包版本 <bdi>${E(version)}</bdi></span>`:''}</div>`}
  <div class="title-row">${category||structuralKinds.has(page.kind)?`<span class="ref-title-icon">${coreOverview?refTocIcons.class:glyph.book}</span>`:''}<h1><bdi>${E(category?.title||page.title)}</bdi></h1></div>
  ${category||coreOverview?'':`<p class="doc-description">${E(page.description).replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>')}</p>`}${symbol?.versionNote||''}
  </header>
  ${refTOC(toc,true,page,category)}${category?category.html:`<div class="prose ref-prose">${coreOverview?.html||symbol?.html||page.doc.html}${directory}</div>`}
  ${category?'':`<aside class="ref-source-summary" aria-label="源码与版本">${page.codeSource?sourceAction('查看 GitHub 源码',page.codeSource):''}${page.qualifiedName&&page.qualifiedName!==page.title?`<span class="ref-qualified">${strongPath(page.qualifiedName)}</span>`:''}<span class="ref-dim">采集于 <time datetime="${page.sourceDate}">${page.sourceDate}</time></span></aside>`}
  ${symbol?.history||''}
  <nav class="ref-back"><a href="${page.parent?.url||catalogPath(language,pkg.id)}">${icons.arrow}<span>${page.parent?`返回 ${strongPath(page.parent.title)}`:'浏览包内目录'}</span></a></nav>
  ${refFooter(language,page)}</main>${refTOC(toc,false,page,category)}</div>`;
  const markdown=category?.markdown||referenceMarkdown(page);
  return {html:isProductOverview?refPythonOverview(page,language,syntaxStylesHref):refFrame(language,page,main,{syntaxStylesHref}),markdown};
}

function refJavascriptDirectory(language,shell,syntaxStylesHref) {
  const pkg=language.packageMap.get(packagePrefix(shell.slug));
  const title=shell.zhTitle ? `${shell.zhTitle} ${shell.title}` : shell.title;
  const memberPath=entry=>entry.slug.slice(shell.slug.length+1);
  const ordered=shell.members.toSorted((a,b)=>
    memberPath(a).split('/').length-memberPath(b).split('/').length || structuralFirst(a,b));
  const localized=ordered.slice(0,MEMBER_PREVIEW);
  return refFrame(language,{...shell,title,pkg:pkg?.id||packagePrefix(shell.slug),directory:true,landing:true},`<div class="main-layout ref-landing"><main class="ref-main" id="main-content">
    <header class="doc-header ref-doc-head"><div class="title-row"><h1>${E(title)} · ${localized.length?'中文索引':'参考目录'}</h1></div><p class="doc-description">尚未收录此页面的完整中文译文。${localized.length?'以下链接通往已发布的中文参考条目。':'可使用侧栏查看官方目录的结构和翻译状态。'}</p></header>
    ${localized.length?`<section data-reference-directory><h2>已发布的中文参考</h2><div class="ref-directory-head"><span class="ref-meta-chip" data-reference-count role="status">${countText(localized.length)}</span></div>${directoryControls(localized)}<ul class="ref-symbol-list">${symbolRows(localized)}</ul></section>`:''}
    ${ordered.length>localized.length&&pkg?`<p><a class="ref-link" href="${catalogPath(language,pkg.id)}">查看该包已收录的全部中文条目 ${icons.arrow}</a></p>`:''}
    ${refFooter(language,shell)}</main></div>`,{titlePart:title,syntaxStylesHref});
}

function* catalogPages(language) {
  if (!language.packages.length) return;
  for (const pkg of [undefined,...language.packages]) {
    const list=pkg?.list||language.packages;
    const total=Math.ceil(list.length/CATALOG_PAGE_SIZE);
    for (let page=1;page<=total;page++) {
      yield {pkg,page,total,visible:list.slice((page-1)*CATALOG_PAGE_SIZE,page*CATALOG_PAGE_SIZE),url:catalogPath(language,pkg?.id,page)};
    }
  }
}
function refCatalog(language,listing,syntaxStylesHref) {
  const {pkg,page,total,visible,url}=listing;
  const title=pkg?`${pkg.root?.title||pkg.id} 中文参考目录`:`${language.label} 中文包目录`;
  const controls=total>1?`<nav class="ref-pager" aria-label="目录分页">${page>1?`<a href="${catalogPath(language,pkg?.id,page-1)}" rel="prev">上一页</a>`:''}<span>第 ${page} / ${total} 页</span>${page<total?`<a href="${catalogPath(language,pkg?.id,page+1)}" rel="next">下一页</a>`:''}</nav>`:'';
  return refFrame(language,null,`<div class="main-layout ref-landing"><main class="ref-main" id="main-content">
    <header class="doc-header ref-doc-head"><div class="ref-doc-actions"><a class="ref-link" href="${language.home}">${language.label} 参考首页</a>${pkg?`<a class="ref-link" href="${catalogPath(language)}">全部中文包</a>`:''}</div><div class="title-row"><h1>${E(title)}</h1></div><p class="ref-muted">此目录仅列出该范围内已审阅并发布的中文条目。</p></header>
    ${pkg?`<section data-reference-directory><div class="ref-directory-head"><span class="ref-meta-chip" data-reference-count role="status">${countText(visible.length)}</span></div>${directoryControls(visible)}<ul class="ref-symbol-list">${symbolRows(visible)}</ul></section>`:`<div class="ref-cards">${landingCards(visible,language)}</div>`}
    ${controls}${refFooter(language,pkg?.root)}
    </main></div>`,{activePath:url,activePackage:pkg?.id,titlePart:title,syntaxStylesHref});
}

export function referenceDirectoryRoutes(reference) {
  return [...reference.languages.values()].flatMap(language=>[language.home,...[...catalogPages(language)].map(page=>page.url),
    ...[...language.sidebar?.shells.values()||[]].map(page=>page.url)]);
}
export function javascriptReferenceSidebarLinks(reference) {
  const sidebar=reference.languages.get('javascript').sidebar;
  return [...new Set(Object.values(sidebar.groups).flatMap(groups=>groups.flatMap(group=>[group.link,...group.rows]))
    .map(row=>row?.url).filter(Boolean))];
}
export function makeReferenceSearchIndex(reference, language='python') {
  const entries=reference.languages.get(language)?.entries||[];
  return entries.map(page=>({
    slug:page.slug, zh:page.title, en:page.qualifiedName || (page.kind==='package'?page.pkg:language==='python'?page.slug.replaceAll('/','.').replace(/^langchain-core\./,'langchain_core.'):page.slug),
    url:page.url, status:'translated', kind:referenceKinds[page.kind], section:page.pkg+' '+referenceKinds[page.kind],
    description:page.description.slice(0,180),
    ...(page.imports.length?{code:page.imports.join(' ')}:{}),
    headings:page.doc.toc.filter(h=>h.depth<=3).slice(0,10).map(({id,title})=>({id,title:title.slice(0,85)})),
  }));
}

export async function writeReference({reference,staged,here=project,syntaxStylesHref}) {
  const assetDir=path.join(staged,'assets');
  await fs.mkdir(assetDir,{recursive:true});
  await Promise.all(['reference.css','reference.js'].map(file=>fs.copyFile(path.join(here,'src',file),path.join(assetDir,file))));
  await fs.writeFile(path.join(assetDir,'reference-coverage.json'),JSON.stringify(reference.report));
  const jsSidebar=reference.languages.get('javascript').sidebar;
  await fs.writeFile(path.join(staged,jsSidebar.assetHref.slice(1)),jsSidebar.asset);
  async function writePage(route,html) {
    const target=path.join(staged,route.slice(1));
    await fs.mkdir(target,{recursive:true});
    await fs.writeFile(path.join(target,'index.html'),html);
  }
  for (const language of reference.languages.values()) {
    await fs.writeFile(path.join(staged,language.search.slice(1)),JSON.stringify(makeReferenceSearchIndex(reference,language.id)));
    await writePage(language.home,refHome(language,reference.report,syntaxStylesHref));
    for (const listing of catalogPages(language)) await writePage(listing.url,refCatalog(language,listing,syntaxStylesHref));
    for (const directory of language.sidebar?.shells.values()||[]) {
      await writePage(directory.url,refJavascriptDirectory(language,directory,syntaxStylesHref));
    }
    for (const entry of language.entries) {
      if (entry.landing) continue;
      const {html,markdown}=refDetail(entry,language,reference,syntaxStylesHref);
      await writePage(entry.url,html);
      await fs.writeFile(path.join(staged,entry.url.slice(1),'page.md'),markdown);
    }
  }
}
