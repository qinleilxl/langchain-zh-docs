import { renderTabs, renderSidebar } from './navigation.mjs';
import { compileIconSprite } from './icon-sprite.mjs';
import { COVERAGE_ANCHOR, TYPESCRIPT_GUIDE, TYPESCRIPT_OVERVIEW } from './guide-languages.mjs';
export const APP_SCRIPT_HREF = '/assets/app-search-v1.js';
export const SITE_NAME = 'LangChain Python 中文文档';
export function escapeHTML(value='') {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
const E = escapeHTML;
export const {icons,iconSprite} = compileIconSprite({
  logo: '<svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true"><rect width="32" height="32" rx="9" fill="currentColor"/><path d="M13.2 10.1l1.4-1.4a4.5 4.5 0 016.4 6.4l-3.6 3.6a4.5 4.5 0 01-6.4 0m7.8 3.2l-1.4 1.4a4.5 4.5 0 01-6.4-6.4l3.6-3.6a4.5 4.5 0 016.4 0" stroke="#fff" stroke-width="1.8" stroke-linecap="round" transform="rotate(-8 16 16)"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.4" stroke="currentColor" stroke-width="1.8"/><path d="m15.5 15.5 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  external: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true"><path d="M13 5h6v6m0-6-8 8m6 0v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="m6 6 12 12m0-12L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  list: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><path d="M9 5h11M9 12h8M9 19h11M4 5h1M4 12h1M4 19h1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  copy: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.65"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" stroke-width="1.65"/></svg>',
  note: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M12 11v5m0-8v.1" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
  layers: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true"><path d="m3 8 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 18l9 5 9-5" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  chevron: '<svg class="chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 9 7 7 7-7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  python: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 11H3v6h7v-4h5a2 2 0 0 0 2-2V4H9a2 2 0 0 0-2 2v3h6m-2 13h4a2 2 0 0 0 2-2v-3h-6m7-7h3v7h-7m-3-9h.1m2 12h.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  typescript: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 11h6m-3 0v7m7.5-6.4c-.5-.4-1-.6-1.7-.6-1 0-1.8.6-1.8 1.5 0 2 3.6 1.3 3.6 3.6 0 1.1-.8 1.9-2 1.9-.8 0-1.5-.3-2-.8" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg class="language-choice-check" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4 10-10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  hash: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><path d="m9 4-4 16m14-16-4 16M4 9h16M3 15h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  'ref-python': '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 1c-4.5 0-5.7 1.2-5.7 3.7V7h6v1H4.5C2 8 1 10.5 1 13c0 2.7 1.2 4.5 3.5 4.5H6v-3c0-2.4 1.6-4 4.1-4h5.4c1.6 0 2.7-1.3 2.7-3V4.6C18.2 2 15.7 1 12 1ZM9.2 4.2a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z"/><path fill-rule="evenodd" d="M12 23c4.5 0 5.7-1.2 5.7-3.7V17h-6v-1h7.8c2.5 0 3.5-2.5 3.5-5 0-2.7-1.2-4.5-3.5-4.5H18v3c0 2.4-1.6 4-4.1 4H8.5c-1.6 0-2.7 1.3-2.7 3v2.9C5.8 22 8.3 23 12 23Zm2.8-3.2a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2Z" transform="translate(0 .5)"/></svg>',
  'ref-javascript': '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M0 0h16v16H0z"/><path fill="var(--paper)" d="M3.25 7.4H9v1.3H6.86v5.5H5.39V8.7H3.25Z M9.5 12.8c.4.9 1.3 1.5 2.6 1.5 1.4 0 2.4-.7 2.4-1.9 0-1.1-.7-1.6-2-2.2l-.4-.2c-.6-.2-.9-.4-.9-.8 0-.4.3-.6.7-.6.5 0 .7.2 1 .6l1.1-.7c-.5-.8-1.2-1.2-2.1-1.2-1.3 0-2.1.8-2.1 1.9 0 1 .6 1.6 1.6 2l.4.2c.7.3 1.2.5 1.2 1 0 .4-.4.7-1 .7-.7 0-1.1-.4-1.4-.9l-1.1.6Z"/></svg>',
  'ref-java': '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10h11v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-4Zm11 0h2a2 2 0 0 1 0 4h-2M3 21h16M10 7c-2-2 2-3 1-5m3 5c-2-2 2-3 1-5"/></svg>',
  'ref-go': '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M10 9c-1.4-1.4-4-.6-4.7 1.8-.6 2.4.7 4.4 2.7 4.4 1.9 0 3-1.3 3.3-3h-3M2 10h1m-2 2h2m-1 2h1"/><ellipse cx="17.2" cy="12" rx="3" ry="3.3" transform="rotate(18 17 12)"/></svg>',
});
export const statuses = {
  translated: ['中文译文', 'translated'],
  partial: ['部分翻译', 'partial'],
  guide: ['中文导读', 'partial'],
  original: ['英文原文', 'original'],
};
export const statusChip = status => {
  const [label, mode] = statuses[status] || statuses.original;
  return `<span class="status-chip status-${mode}">${E(label)}</span>`;
};
export function names(page) {
  return [page.titleZh || page.title, page.titleZh && page.titleZh !== page.title ? page.title : ''];
}
const official = 'https://docs.langchain.com/oss/python/langchain/overview';
export function hrefPage(page) {
  if (page.route === '/reference/' || (page.route && /^\/(?:sections|reference)\/(?:[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\/)+$/.test(page.route))) return page.route;
  return '/docs/'+page.slug.split('/').map(encodeURIComponent).join('/')+'/';
}
const renderLink = (label,url,className, external = false) => `<a class="${E(className)}" href="${E(url)}">${E(label)}${external?icons.external:''}</a>`;
const menuIcon = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><path d="m14 3 7 7-2.8 2.8-2.1-2.1-9 9a2 2 0 0 1-2.8-2.8l9-9L11.2 6z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const chatIcon = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><path d="M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-4 3v-3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm1 5h10m-10 4h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const gitIcon = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><path d="M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.3a2.9 2.9 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.5 7a4.3 4.3 0 0 0-.2-3.3s-1-.3-3.4 1.3a12 12 0 0 0-6 0C6.6 3.4 5.5 3.7 5.5 3.7A4.3 4.3 0 0 0 5.3 7 4.7 4.7 0 0 0 4 10.5c0 4.7 2.8 5.7 5.5 6a2.9 2.9 0 0 0-.8 2.2V22" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const themeIcon = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M12 17v4m-4 0h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
function header({group='概览',name='LangChain 概览',activeTab='langchain',guideLanguage}) {return `<header class="header"><div class="header-inner">
  <div class="topbar"><div class="header-start">
    <a class="brand" href="/" aria-label="LangChain 中文文档首页"><span class="community-brand">LangChain 中文文档</span></a>
    <details class="dropdown products"><summary>${menuIcon}<span lang="en">Build</span>${icons.chevron}</summary>
    <div class="dropdown-panel"><a href="${guideLanguage===TYPESCRIPT_GUIDE ? TYPESCRIPT_OVERVIEW : '/docs/overview/'}" lang="en" aria-current="true">Build</a><a href="https://docs.langchain.com/langsmith/home">LangSmith</a></div></details>
  </div>
  <div class="header-search"><button type="button" class="search-open" data-search-open aria-label="搜索文档">${icons.search}<span>搜索…</span><kbd>⌘K</kbd></button></div>
  <div class="header-end">
    <a class="header-button assistant-link" href="https://chat.langchain.com/" aria-label="前往 LangChain 官方 Ask AI">${chatIcon}<span lang="en">Ask AI</span></a>
    <a class="header-button repo-link" href="https://github.com/langchain-ai">${gitIcon}<span lang="en">GitHub</span></a>
    <a class="header-button try-link" href="https://smith.langchain.com/" lang="en">Try LangSmith ${icons.chevron}</a>
    <details class="dropdown theme-menu"><summary aria-label="切换主题" title="切换主题">${themeIcon}</summary>
      <div class="dropdown-panel"><button type="button" data-theme-pick="system">跟随系统</button><button type="button" data-theme-pick="light">浅色</button><button type="button" data-theme-pick="dark">深色</button></div></details>
  </div></div>
  ${renderTabs('product-tabs',activeTab,guideLanguage)}
  <button id="nav-toggle" type="button" class="mobile-breadcrumb" aria-expanded="false" aria-controls="site-sidebar" aria-label="打开文档导航">${icons.menu}<span>${E(group)}</span><span aria-hidden="true">›</span><strong>${E(name)}</strong></button>
  </div></header>`;}

const footer = typescript => `<footer class="footer"><p>非官方中文译本 · ${renderLink('LangChain 官方英文文档',typescript ? official.replace('/oss/python/', '/oss/javascript/') : official,'plain-link',true)}</p><a href="${typescript ? TYPESCRIPT_OVERVIEW+'#'+COVERAGE_ANCHOR : '/#catalog'}" class="plain-link">文档目录</a><a href="/license.txt" class="plain-link">MIT 许可</a></footer>`;
export function stylesheetLinks(syntaxStylesHref) {
  return `<link rel="stylesheet" href="/assets/styles.css">${syntaxStylesHref?`<link rel="stylesheet" href="${E(syntaxStylesHref)}">`:''}<link rel="stylesheet" href="/assets/documentation-cards.css">`;
}
export function frame({title,description,body,slug='',mode='docs',groups=[],group,name,source,activeTab='langchain',sectionNav,guideLanguage,guideChoices,syntaxStylesHref}) {
  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="theme-color" content="#ffffff"><meta name="description" content="${E(description)}"><title>${E(title)}</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><script>try{document.documentElement.dataset.theme=localStorage.getItem('lc-theme')||'system'}catch{}</script>${stylesheetLinks(syntaxStylesHref)}<script type="module" src="${APP_SCRIPT_HREF}"></script></head><body data-slug="${E(slug)}" data-page="${E(mode)}" data-product="${E(activeTab)}"${guideLanguage ? ` data-guide-language="${E(guideLanguage)}"` : ''}><a class="skip-link" href="#main-content">跳到正文</a>${header({group,name,activeTab,guideLanguage})}<div id="sidebar-overlay" class="sidebar-overlay" hidden></div><div class="shell">${renderSidebar(groups,slug,source,activeTab,sectionNav,guideLanguage,guideChoices)}${body}</div><div id="announce" class="visually-hidden" aria-live="polite"></div></body></html>`;
}
function pageLabel(page, headingLevel = '') {
  const [primary,secondary] = names(page);
  const wrap = headingLevel || 'span';
  return `<${wrap} class="entry-title">${E(primary)}</${wrap}>${secondary ? `<span class="entry-secondary" lang="en">${E(secondary)}</span>`:''}`;
}
function renderHome({sections, counts, page, doc, next, guideChoices, syntaxStylesHref}) {
  const renderGroup = (g, depth=0, order=0) => `<details class="catalog-section" id="catalog-section-${g.index}" ${depth === 0 && order < 3 ? 'open' : ''}><summary><span><strong>${E(g.title)}</strong>${g.titleEn && g.titleEn !== g.title ? `<small lang="en">${E(g.titleEn)}</small>`:''}</span><span class="catalog-count">${g.pages.length} 篇</span>${icons.chevron}</summary><ul>${g.items.map(item=>item.type==='section' ? `<li class="catalog-nested">${renderGroup(item.group,depth+1)}</li>` : `<li><a href="${hrefPage(item.page)}">${pageLabel(item.page)}</a></li>`).join('')}</ul></details>`;
  const catalog = `<section id="catalog" class="catalog"><div class="catalog-title"><h2>文档目录</h2><button type="button" class="text-button" id="expand-catalog" aria-expanded="false">展开全部</button></div><p>本站收录 ${counts.translated} 篇 LangChain Python 中文译文，保留英文专有名词、API 名称与官方原文链接。</p>${sections.map((s,i)=>renderGroup(s,0,i)).join('')}</section>`;
  return page ? renderDoc({page, html:doc?.html||'',toc:doc?.toc||[],next,groups:sections,extra:catalog,home:true,guideChoices,syntaxStylesHref}) :
    frame({title:SITE_NAME,description:SITE_NAME,groups:sections,mode:'home',guideChoices,syntaxStylesHref,body:`<main id="main-content" class="main-layout">${catalog}${footer(false)}</main>`});
}
function renderTOC(toc, mobile = false) {
  const displayTocTitle = title => /^[A-Za-z][^（]*（([^（）]+)）$/.exec(title)?.[1] || title;
  const links = toc.map(h=>`<li class="toc-depth-${h.depth}"><a href="#${encodeURIComponent(h.id)}">${E(displayTocTitle(h.title))}</a></li>`).join('');
  return !links ? '' : mobile ? `<details class="mobile-toc"><summary>${icons.list}本页目录</summary><ul>${links}</ul></details>` : `<aside class="page-toc" aria-label="本页目录"><nav><p>${icons.list} 本页目录</p><ul>${links}</ul></nav></aside>`;
}
function renderDoc({page, html, toc, prev, next, groups=[], before='', extra='', home=false, sectionNav, guideChoices=page.guideChoices, syntaxStylesHref, typescriptCoverage}) {
  const [primary] = names(page);
  const isTypeScript = page.guideLanguage === TYPESCRIPT_GUIDE;
  const coverage = isTypeScript && page.pairSlug === 'overview' ? typescriptCoverage : null;
  // Keep existing fragment links useful without a progress callout on completed guides.
  const coverageAnchor = coverage && !coverage.pending ? ` id="${COVERAGE_ANCHOR}"` : '';
  const coverageNotice = coverage?.pending
    ? `<aside class="notice" id="${COVERAGE_ANCHOR}" aria-label="TypeScript 翻译进度">${icons.note}<p>TypeScript 指南已译 <strong>${coverage.translated} / ${coverage.total}</strong> 篇。目录中标有「待翻译」的页面尚无中文译文。</p></aside>` : '';
  const siteName = isTypeScript ? 'LangChain TypeScript 中文文档' : SITE_NAME;
  const source = page.source && renderLink('查看英文原文', page.source, 'source-link', true);
  const notice = ({partial:'此页只翻译了部分内容，其余内容请查看英文原文。',guide:sectionNav ? '下方是本栏的中文导读。可从上方目录打开已完成的中文译文。' : '此页是中文导读。完整内容与最新示例请查看英文原文。'})[page.status];
  const prose = page.status === 'original'
    ? `<div class="untranslated"><h2>此页尚未翻译</h2><p>已收录对应的英文文档。请通过下方入口查阅该页的完整内容。</p>${source||''}</div>`
    : `${notice?`<div class="notice">${icons.note}<p>${E(notice)}</p></div>`:''}<div class="prose">${html}</div>`;
  const paginator = (p,position) => p ? `<a class="pager-${position}" href="${hrefPage(p)}"><span>${position==='prev'?'上一篇':'下一篇'}</span><strong>${E(names(p)[0])}</strong>${icons.arrow}</a>`:'';
  const catalog = sectionNav ? `<a href="${E(sectionNav.route)}#section-catalog">浏览栏目目录</a>` : `<a href="${isTypeScript ? TYPESCRIPT_OVERVIEW+'#'+COVERAGE_ANCHOR : '/#catalog'}">浏览全部译文</a>`;
  const actions = `<div class="doc-actions"><button class="copy-page" type="button" data-copy-page="${hrefPage(page)}page.md">${icons.copy}<span>复制页面</span></button><details class="dropdown copy-options"><summary aria-label="文档选项">${icons.chevron}</summary><div class="dropdown-panel">${source||''}${catalog}</div></details></div>`;
  const breadcrumbs = page.sectionRoot && sectionNav
    ? `<a href="${E(page.sectionRoot)}">${E(sectionNav.titleZh)}</a>${page.sectionTrail.map(label => `<span aria-hidden="true">›</span><span>${E(label)}</span>`).join('')}`
    : E(page.sectionTitle);
  return frame({title:home ? siteName : `${primary} · ${siteName}`,description:page.description || `${primary}，${siteName}。`,slug:page.slug,mode:home?'home':'docs',groups,sectionNav,activeTab:page.product||'langchain',group:page.sectionTitle,name:primary,source:page.source,guideLanguage:page.guideLanguage,guideChoices,syntaxStylesHref,body:`<div class="main-layout doc-layout"><main class="doc-main" id="main-content"><header class="doc-header"${coverageAnchor}><div class="breadcrumbs">${breadcrumbs}<span class="translation-label">非官方中文译本</span></div><div class="title-row"><h1>${E(primary)}</h1>${actions}</div>${page.description ? `<p class="doc-description">${E(page.description).replace(/`([^`]+)`/g, '<code>$1</code>')}</p>`:''}</header>${coverageNotice}${before}${renderTOC(toc,true)}${prose}${page.source && page.status !== 'original' ? `<div class="end-source">${source}</div>`:''}${prev||next?`<nav class="paginator" aria-label="相邻文档">${paginator(prev,'prev')}${paginator(next,'next')}</nav>`:''}${extra}${footer(isTypeScript)}</main>${renderTOC(toc)}</div>`});
}
export { renderHome, renderDoc };
