import { createHash } from 'node:crypto';
import { escapeHTML as E, icons } from './template.mjs';
import { localReferencePath, officialReferencePath, packagePrefix, REFERENCE_UPSTREAM } from './reference-inventory.mjs';
import { javascriptSidebarGroups } from './reference-javascript-sidebar-data.mjs';

const projectRoots = {
  langchain:'langchain', deepagents:'deepagents', langgraph:'langchain-langgraph',
  integrations:'langchain-community', langsmith:'langsmith',
};
export const javascriptSidebarHome = product => projectRoots[product] || projectRoots.langchain;
export const javascriptSidebarHomeAvailable = slug => Object.values(projectRoots).includes(slug);

const zh = {
  'Overview':'概览', 'LangChain Core':'核心库', 'Text Splitters':'文本分割器',
  'MCP Adapters':'MCP 适配器', 'Browser':'浏览器', 'Universal':'通用接口', 'Hub':'中心',
  'Load':'加载', 'Serializable':'序列化', 'Encoder Backed':'编码存储',
  'File System':'文件系统', 'In Memory':'内存', 'Tools':'工具', 'Agents':'智能体',
  'Caches':'缓存', 'Base':'基类', 'Dispatch':'派发', 'Web':'网页环境', 'Manager':'管理器',
  'Promises':'异步任务', 'Chat History':'聊天历史', 'Context':'上下文', 'Decisions':'决策',
  'Documents':'文档', 'Embeddings':'嵌入', 'Errors':'错误', 'Example Selectors':'示例选择器',
  'Indexing':'索引', 'Chat Models':'聊天模型', 'Compat':'兼容性', 'Event':'事件',
  'Openai Completions Stream':'OpenAI 补全流', 'Profile':'配置描述', 'Stream':'流',
  'Structured Output':'结构化输出', 'Memory':'记忆', 'Messages':'消息', 'Tool':'工具',
  'Output Parsers':'输出解析器', 'Openai Functions':'OpenAI 函数', 'Openai Tools':'OpenAI 工具',
  'Outputs':'输出', 'Prompt Values':'提示值', 'Prompts':'提示词', 'Retrievers':'检索器',
  'Document Compressors':'文档压缩器', 'Runnables':'可运行对象', 'Graph':'图',
  'Singletons':'单例', 'Stores':'存储', 'Structured Query':'结构化查询', 'Testing':'测试',
  'Console':'控制台', 'Log Stream':'日志流', 'Run Collector':'运行收集器',
  'Tracer Langchain':'LangChain 追踪器', 'Async Caller':'异步调用器', 'Chunk Array':'数组分块',
  'Env':'环境变量', 'Event Source Parse':'事件源解析', 'Format':'格式化',
  'Function Calling':'函数调用', 'Gateway':'网关', 'Hash':'哈希', 'Json Patch':'JSON 补丁',
  'Json Schema':'JSON 模式', 'Math':'数学', 'Standard Schema':'标准模式', 'Types':'类型',
  'Vectorstores':'向量存储', 'Vector Stores':'向量存储', 'Document Loaders':'文档加载器',
  'Tools & Agents':'工具与智能体', 'Memory & Stores':'记忆与存储', 'Utilities':'实用工具',
  'Channels':'通道', 'Prebuilt':'预构建组件', 'Remote':'远程接口', 'Client':'客户端',
  'Auth':'身份验证', 'Logging':'日志', 'Server':'服务端', 'Shallow':'浅层检查点', 'Store':'存储',
  'Utils':'实用工具', 'Agent':'智能体', 'Middleware':'中间件', 'Backends':'后端',
  'Sandboxes':'沙箱', 'Skills':'技能', 'Subagents':'子智能体', 'Adapter':'适配器',
  'IDE Integration':'IDE 集成', 'Sandbox Standard Tests':'沙箱标准测试',
  'Community':'社区集成', 'Getting started':'快速开始', 'Selectors':'选择器',
  'Interrupts & headless tools':'中断与无界面工具', 'Subagents & subgraphs':'子智能体与子图',
  'Fork & edit from a checkpoint':'从检查点分叉与编辑', 'Submission queue':'提交队列',
  'Multimodal media':'多模态媒体', 'Transports':'传输协议',
  'StreamProvider & context':'StreamProvider 与上下文', 'provideStream & context':'provideStream 与上下文',
  'Dependency injection':'依赖注入', 'Type safety':'类型安全', 'Migrating to v1':'迁移到 v1',
};
const visible = en => zh[en] ? `${E(zh[en])} <small lang="en">${E(en)}</small>` : E(en);
const packageId = ([slug,,disclosure,rows]) => packagePrefix(disclosure?rows[0]?.[0]||'':slug);
const packageProducts = new Map(Object.entries(javascriptSidebarGroups).flatMap(([product,groups])=>groups.map(group=>[packageId(group),product])));
export const javascriptSidebarProduct = pkg => packageProducts.get(pkg) || null;

function localizedRow(language, aliases, shells, slug, title) {
  const local = language.bySlug.get(slug)?.url;
  const alias = aliases.get(officialReferencePath('javascript',slug));
  const shell = shells.get(slug);
  const url = local || (alias && alias.url+alias.fragment) || shell?.url;
  return {slug,title,url,status: !url?'missing':shell && !local && !alias?'directory':'translated'};
}

export function prepareJavascriptSidebar(language, aliases) {
  const shells = new Map(), bySlug = new Map();
  for (const [product,groups] of Object.entries(javascriptSidebarGroups)) {
    for (const [slug,title,,rows] of groups) {
      if (slug) bySlug.set(slug,{title,product});
      for(const [child,label] of rows) bySlug.set(child,{title:label==='Overview'?title:label,product});
    }
  }
  const descendants = new Map();
  for(const entry of language.entries) {
    const parts=entry.slug.split('/');
    for(let len=1;len<parts.length;len++){
      const slug=parts.slice(0,len).join('/');
      if (!bySlug.has(slug)) continue;
      if(!descendants.has(slug)) descendants.set(slug,[]);
      descendants.get(slug).push(entry);
    }
  }
  for(const [slug,{title,product}] of bySlug){
    const official=officialReferencePath('javascript',slug);
    if(language.bySlug.has(slug) || (!javascriptSidebarHomeAvailable(slug) && aliases.has(official))) continue;
    const members=descendants.get(slug)||[];
    if(!members.length && !javascriptSidebarHomeAvailable(slug)) continue;
    shells.set(slug,{slug,title,zhTitle:zh[title],product,members,url:localReferencePath('javascript',slug),
      source:REFERENCE_UPSTREAM+official});
  }
  const groups = Object.fromEntries(Object.entries(javascriptSidebarGroups).map(([product,items])=>[product,items.map(group=>{
    const [slug,title,disclosure,rows]=group;
    return {id:packageId(group),title,disclosure,link:slug?localizedRow(language,aliases,shells,slug,title):null,
      rows:rows.map(([child,label])=>localizedRow(language,aliases,shells,child,label))};
  })]));
  // This asset contains only build-generated HTML, using escaped labels and validated
  // local paths. Cache it once rather than repeating hundreds of rows in each page.
  const templates=Object.fromEntries(Object.keys(groups).map(product=>[product,renderJavascriptSidebarGroups(groups[product])]));
  const asset=`export default ${JSON.stringify(templates)};\n`;
  const assetHref=`/assets/reference-javascript-sidebar-${createHash('sha256').update(asset).digest('hex').slice(0,12)}.js`;
  return {groups,shells,asset,assetHref};
}

function label(title) {
  return `<span class="ref-side-label">${visible(title)}</span>`;
}
function rowMarkup({slug,title,url,status},activePath,heading=false){
  const classes = heading ? 'ref-js-nav-heading' : 'ref-js-nav-row';
  const selected = url && url===activePath;
  const badge = status==='missing'?'未翻译':status==='directory'?'中文索引':'';
  const body = label(title)+(badge?`<small class="ref-js-nav-status">${badge}</small>`:'');
  return url
    ? `<a class="${classes}" href="${E(url)}" data-nav-slug="${E(slug)}"${selected?' aria-current="page"':''}>${body}</a>`
    : `<span class="${classes}" data-nav-untranslated>${body}</span>`;
}

export function renderJavascriptSidebarGroups(groups,{activePath,activePackage,compact=false}={}){
  return groups.map(({id,title,disclosure,link,rows})=>{
    const current = activePackage===id;
    const renderedRows = compact ? '' : rows.map(row=>`<li>${rowMarkup(row,activePath)}</li>`).join('');
    const ul = renderedRows ? `<ul>${renderedRows}</ul>` : '';
    const open = current ? ' open' : '';
    const head = disclosure
      ? compact ? `<span class="ref-js-nav-heading">${label(title)}</span>`
        : `<details${open}><summary class="ref-js-nav-heading">${label(title)}${icons.chevron}</summary>${ul}</details>`
      : rowMarkup(link,activePath,true)+ul;
    return `<div class="ref-nav-group ref-js-nav-group" data-js-nav-package="${E(id)}"${current?' data-current':''}>${head}</div>`;
  }).join('');
}
