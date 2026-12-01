import { escapeHTML as E, hrefPage, icons } from './template.mjs';
import { renderSectionSidebar } from './section-navigation.mjs';
import { COVERAGE_ANCHOR, TYPESCRIPT_GUIDE, TYPESCRIPT_OVERVIEW } from './guide-languages.mjs';

export const productNavigation = [
  ['overview', '概览', 'Overview', '/sections/overview/'],
  ['managed-deep-agents', 'Managed Deep Agents', 'Managed Deep Agents', '/sections/managed-deep-agents/'],
  ['deep-agents', 'Deep Agents', 'Deep Agents', '/sections/deep-agents/'],
  ['langchain', 'LangChain', 'LangChain', '/docs/overview/'],
  ['langgraph', 'LangGraph', 'LangGraph', '/sections/langgraph/'],
  ['openwiki', 'OpenWiki', 'OpenWiki', '/sections/openwiki/'],
  ['integrations', '集成', 'Integrations', '/sections/integrations/'],
  ['learn', '学习', 'Learn', '/sections/learn/'],
  ['reference', 'API 参考', 'Reference', '/reference/'],
  ['contribute', '参与贡献', 'Contribute', '/sections/contribute/'],
];
export function renderTabs(className = 'product-tabs', activeTab = 'langchain', guideLanguage) {
  return `<nav class="${className}" aria-label="产品导航">${productNavigation.map(([key, label, english, target]) => {
    const href = guideLanguage === TYPESCRIPT_GUIDE ? ({langchain:TYPESCRIPT_OVERVIEW, reference:'/reference/javascript/'})[key] || target : target;
    return `<a href="${href}"${label === english ? ' lang="en"' : ` title="${E(english)}"`}${key === activeTab ? ' aria-current="true"' : ''}>${E(label)}</a>`;
  }).join('')}</nav>`;
}
export const bilingual = (zh, en) => zh && zh !== en
  ? `<span class="nav-label"><span>${E(zh)}</span> <span class="nav-en" lang="en">${E(en || zh)}</span></span>`
  : `<span class="nav-label" lang="en">${E(en || zh)}</span>`;

const navTitles = {
  overview: 'Overview', install: 'Install', 'changelog-py': 'Changelog',
  'middleware/overview': 'Overview', 'frontend/overview': 'Overview', 'context-engineering': 'Context engineering',
};
const pathBase = 'https://docs.langchain.com/oss/';
export function renderGuideLanguagePicker(choices = []) {
  const current = choices.find(choice => choice.active);
  if (!current) return '';
  const options = choices.map(({id,label,href,active,fallback,anchors}) =>
    `<a href="${E(href)}"${active ? ' aria-current="true"' : ''}${anchors.length ? ` data-language-anchors="${E(JSON.stringify(anchors))}"` : ''}><span class="language-icon">${icons[id]}</span><span class="language-picker-label"><span lang="en">${E(label)}</span>${fallback ? `<small class="language-picker-note">当前页暂无 ${E(label)} 译文，打开概览</small>` : ''}</span>${active ? icons.check : ''}</a>`);
  return `<details class="language-picker dropdown"><summary aria-label="切换文档语言：${E(current.label)}"><span class="language-icon">${icons[current.id]}</span><span lang="en">${E(current.label)}</span>${icons.chevron}</summary><div class="dropdown-panel">${options.join('')}</div></details>`;
}

export function renderSidebar(groups, slug, source, activeTab, sectionNav, guideLanguage, guideChoices) {
  if (sectionNav) return `<aside id="site-sidebar" class="sidebar" aria-label="文档导航">${renderSectionSidebar(sectionNav, slug)}${renderTabs('mobile-product-tabs',activeTab)}</aside>`;
  if (activeTab && activeTab !== 'langchain') return `<aside id="site-sidebar" class="sidebar" aria-label="文档导航"><nav id="site-nav" class="site-nav" aria-label="中文文档栏目"><section class="nav-group"><h2>${bilingual('中文文档栏目','Documentation sections')}</h2><ul>${productNavigation.map(([key,zh,en,url])=>`<li><a href="${url}"${key === activeTab ? ' aria-current="page"' : ''}>${bilingual(zh,en)}</a></li>`).join('')}</ul></section></nav>${renderTabs('mobile-product-tabs',activeTab)}</aside>`;
  const isTypeScript = guideLanguage === TYPESCRIPT_GUIDE;
  const catalog = isTypeScript ? `${TYPESCRIPT_OVERVIEW}#${COVERAGE_ANCHOR}` : '/#catalog';
  const official = source || pathBase + (isTypeScript ? 'javascript' : 'python') + '/langchain/overview';
  const pageLink = page => {
    const label = bilingual(page.titleZh || page.title, navTitles[page.pairSlug || page.slug] || page.title);
    if (isTypeScript && page.status !== 'translated') return `<li><span class="guide-untranslated" aria-disabled="true">${label}<small>待翻译</small></span></li>`;
    return `<li><a href="${hrefPage(page)}"${(slug || 'overview') === page.slug ? ' aria-current="page"' : ''}>${label}${page.slug === 'changelog-py' ? '<span class="nav-link-mark" aria-hidden="true">↗</span>' : ''}</a></li>`;
  };
  const groupContents = group => `<ul>${group.items.map(item => item.type === 'page' ? pageLink(item.page) :
    `<li class="nav-sub"><details${item.group.pages.some(page => page.slug === slug) ? ' open' : ''}><summary>${bilingual(item.group.title,item.group.titleEn)}${icons.chevron}</summary>${groupContents(item.group)}</details></li>`).join('')}</ul>`;
  return `<aside id="site-sidebar" class="sidebar" aria-label="文档导航">
    ${renderGuideLanguagePicker(guideChoices)}
    <nav id="site-nav" class="site-nav" aria-label="文档">${groups.length ? groups.map((group,i)=> i===0
      ? `<section class="nav-group nav-intro">${groupContents(group)}</section>`
      : `<section class="nav-group"><h2>${bilingual(group.title,group.titleEn)}</h2>${groupContents(group)}</section>`).join('') : `<a href="${catalog}">${bilingual('文档目录','Documentation index')}</a>`}
    <section class="nav-group nav-extra"><a href="${catalog}">${bilingual('文档目录','Documentation index')}</a><a href="${E(official)}">${bilingual('英文官方文档', 'Official English docs')}${icons.external}</a></section></nav>
    ${renderTabs('mobile-product-tabs', activeTab, guideLanguage)}</aside>`;
}
