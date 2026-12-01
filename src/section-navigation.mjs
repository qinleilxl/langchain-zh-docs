import { escapeHTML as E, icons } from './template.mjs';

const published = item => item.status === 'translated';

function bilingual(zh, en) {
  return zh !== en ? `<span class="section-name"><span>${E(zh)}</span> <span class="section-en" lang="en">${E(en)}</span></span>`
    : `<span class="section-name"${/\p{Script=Han}/u.test(zh) ? '' : ' lang="en"'}>${E(zh)}</span>`;
}

const containsSlug = (item, active) => item.type === 'group'
  ? item.items.some(node => containsSlug(node, active)) : published(item) && item.slug === active;
function treeList(items, {active, sidebar}) {
  const entries = items.map(item => {
    const label = bilingual(item.titleZh, item.title);
    if (item.type === 'group') {
      const open = sidebar && containsSlug(item, active);
      return `<li class="nav-sub"><details${open ? ' open' : ''}><summary>${label}${icons.chevron}</summary>${treeList(item.items, {active, sidebar})}</details></li>`;
    }
    if (published(item)) return `<li><a href="${E(item.route)}"${sidebar && item.slug === active ? ' aria-current="page"' : ''}>${label}</a></li>`;
    const external = item.type === 'external';
    return `<li><span class="section-inactive" aria-disabled="true">${label} <span class="section-state">${external ? '外部资源' : '待翻译'}</span></span></li>`;
  });
  return `<ul>${entries.join('')}</ul>`;
}

export function renderSectionSidebar(section, active) {
  const label = bilingual(section.titleZh, section.title);
  const {translated,total} = section.coverage;
  const catalogue = section.catalogue;
  return `<nav id="site-nav" class="site-nav section-sidebar" aria-label="栏目文档">
    <section class="nav-group nav-intro">
      <h2>${label}</h2>
      <a href="${E(section.route)}"${section.slug === active ? ' aria-current="page"' : ''}>栏目目录</a>
      <p class="section-nav-count">${translated} / ${total} 篇已译</p>
      ${catalogue ? `<a href="${E(catalogue.route)}"${catalogue.route === '/' + active + '/' ? ' aria-current="page"' : ''}>集成详情目录</a>` : ''}
    </section>
    <section class="nav-group"><h2>子目录</h2>${treeList(section.items, {active, sidebar:true})}</section>
  </nav>`;
}

export function renderSectionDirectory(section) {
  const {translated,total,pending} = section.coverage;
  const version = section.version.commit;
  const scope = `${section.version.repo}/tree/${version}`;
  return `<section class="section-catalog" id="section-catalog" aria-labelledby="section-catalog-title">
    <h2 id="section-catalog-title">栏目目录</h2>
    <p class="section-progress"><strong>${translated} / ${total} 篇已译</strong>${pending ? `<span>${pending} 篇待翻译</span>` : '<span>本版导航已全译</span>'}</p>
    <p class="section-scope">目录以<a href="${E(scope)}">官方文档版本 ${E(version.slice(0, 7))}</a>的导航为准。${pending ? ' 标有「待翻译」的条目尚无站内译文。' : ''}</p>
    ${section.catalogue ? renderIntegrationCatalogueHint(section.catalogue) : ''}
    ${treeList(section.items, {sidebar:false})}
  </section>`;
}

export function renderIntegrationCatalogueHint(catalogue) {
  const {translated,total,pending} = catalogue.report;
  return `<p class="section-scope"><a href="${E(catalogue.route)}">集成详情目录</a>另计：${translated} / ${total} 篇已译。${pending
    ? '已译条目打开站内中文正文；未译条目从官方目录链接打开英文原文。'
    : '已核对的详情条目均可打开站内中文正文。'}</p>`;
}

export function renderIntegrationCatalogue(catalogue) {
  const {translated,total,pending,notInVerifiedCatalogues,linkedWithoutPinnedSource} = catalogue.report;
  const {repo,commit} = catalogue.version;
  let openGroups = 0;
  const groups = catalogue.categories.map(group => {
    const open = group.translated && openGroups++ < 2;
    return `<li class="nav-sub"><details${open ? ' open' : ''}><summary><span class="section-name">${E(group.titleZh)}
      <span class="section-state">${group.translated} / ${group.total} 篇已译</span></span>${icons.chevron}</summary>
      ${treeList(group.items, {sidebar:false})}</details></li>`;
  }).join('');
  return `<section class="section-catalog" aria-labelledby="integration-catalogue-title">
    <h2 id="integration-catalogue-title">按类别浏览</h2>
    <p class="section-progress"><strong>${translated} / ${total} 篇已译</strong><span>${pending ? pending + ' 篇待翻译' : '已核对详情全部译完'}</span></p>
    <p class="section-scope">这里列出官方 Python 集成目录中可找到、且在<a href="${E(repo + '/tree/' + commit)}">固定版本 ${E(commit.slice(0,7))}</a>中有源码的详情页，与栏目侧栏的导航页分别统计。已完成的中文译文可直接打开；「待翻译」没有站内译文。${notInVerifiedCatalogues
      ? `固定版本中另有 ${notInVerifiedCatalogues} 个源码文件未在核对的官方目录中找到，不计入这里的覆盖率。` : ''}${linkedWithoutPinnedSource
      ? `另有 ${linkedWithoutPinnedSource} 个目录链接未在固定版本中找到对应源码，也未计入。` : ''}</p>
    <ul>${groups}</ul>
  </section>`;
}
