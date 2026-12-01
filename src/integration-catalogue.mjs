import fs from 'node:fs/promises';

export const INTEGRATION_CATALOGUE_ROUTE = '/sections/integrations/catalogue/';
export const PYTHON_INTEGRATION_PREFIX = '/oss/python/integrations/';
const ORIGIN = 'https://docs.langchain.com';
const pathPart = /^[A-Za-z0-9][A-Za-z0-9_-]*(?:\.[A-Za-z0-9_-]+)*$/u;
const titleText = value => typeof value === 'string' && value.trim() && !/[\0-\x1f]/u.test(value) ? value.trim() : '';

export async function loadIntegrationCatalogue({inventoryFile, section, loadArticle}) {
  const inventory = JSON.parse(await fs.readFile(inventoryFile, 'utf8'));
  const {repo, commit, groups, summary, liveLinksWithoutPinnedMdx} = inventory;
  if (repo !== section.version.repo || commit !== section.version.commit) {
    throw new Error('Integration catalogue must use the same pinned commit as the section inventory');
  }
  if (!Array.isArray(groups) || !groups.length || !summary || !Array.isArray(liveLinksWithoutPinnedMdx)) {
    throw new Error('Invalid integration catalogue inventory');
  }

  const sidebarSources = new Set(section.pages.flatMap(page => [page.source,page.navigationSource]).map(value => value.replace(/\/index\/?$/u,'')));
  const sidebarRoutes = new Set(section.pages.map(page => page.targetRoute));
  sidebarRoutes.add(INTEGRATION_CATALOGUE_ROUTE);
  const seenGroups = new Set(), seenSources = new Set(), parents = new Set();
  const sourceAliases = new Map(), pages = [], pending = [], categories = [];
  let excluded = 0;

  for (const group of groups) {
    const groupTitle = titleText(group?.titleZh);
    if (!groupTitle || !/\p{Script=Han}/u.test(groupTitle) || !pathPart.test(group.slug || '') ||
        seenGroups.has(group.slug) || !Array.isArray(group.items) || !group.items.length) {
      throw new Error('Invalid integration catalogue category: ' + group?.slug);
    }
    seenGroups.add(group.slug);
    const items = [];
    for (const entry of group.items) {
      if (!entry || typeof entry !== 'object') throw new Error('Missing integration catalogue entry in ' + group.slug);
      const {source, mdxPath, upstreamBlob, catalogueParents} = entry;
      const title = titleText(entry.title);
      const relative = typeof source === 'string' && source.startsWith(ORIGIN + PYTHON_INTEGRATION_PREFIX)
        ? source.slice((ORIGIN + PYTHON_INTEGRATION_PREFIX).length) : '';
      const parts = relative.split('/');
      const [category] = parts;
      const expectedFile = (entry.sharedBetweenLanguages ? 'src/oss/integrations/' : 'src/oss/python/integrations/') + relative;
      const slug = 'sections/integrations/' + relative;
      const route = '/' + slug + '/';
      if (!title || entry.sidebar !== false || typeof entry.sharedBetweenLanguages !== 'boolean' ||
          entry.category !== category || category !== group.slug ||
          parts.some(part => !pathPart.test(part)) || /(?:^|\/)index$|\.mdx?$/u.test(relative) ||
          ![expectedFile + '.mdx',expectedFile + '.md',expectedFile + '/index.mdx',expectedFile + '/index.md'].includes(mdxPath) ||
          !/^[a-f0-9]{40}$/u.test(upstreamBlob || '') ||
          (entry.upstreamCommit !== undefined && (typeof entry.upstreamCommit !== 'string' || !/^[a-f0-9]{40}$/u.test(entry.upstreamCommit))) || !Array.isArray(catalogueParents) ||
          catalogueParents.some(parent => !sidebarSources.has(parent)) || new Set(catalogueParents).size !== catalogueParents.length ||
          seenSources.has(source) || sidebarSources.has(source) || sidebarRoutes.has(route)) {
        throw new Error('Invalid or duplicate integration catalogue entry: ' + source);
      }
      seenSources.add(source);
      if (!catalogueParents.length) { excluded++; continue; }

      for (const parent of catalogueParents) parents.add(parent);
      const sourcePath = PYTHON_INTEGRATION_PREFIX + relative;
      // Pinned MDX uses language-neutral links, while live Python exports use
      // /oss/python/. Never alias explicitly language-qualified JS links.
      sourceAliases.set('/oss/integrations/' + relative, sourcePath);
      const base = {
        type:'page', slug, route, source, navigationSource:source, title, titleZh:title, product:'integrations',
        sectionTitle:groupTitle, sectionTrail:[groupTitle], sectionRoot:section.route,
      };
      const article = await loadArticle(relative,base);
      if (article) {
        items.push(article);
        pages.push(article);
      } else {
        items.push({...base,route:undefined,status:'pending'});
        pending.push({slug,source});
      }
    }
    if (items.length) {
      // Put new Chinese reading material first while retaining the inventory
      // order within each status.
      const translated = items.filter(item=>item.status==='translated');
      const ordered = [...translated, ...items.filter(item=>item.status==='pending')];
      categories.push({slug:group.slug,titleZh:groupTitle,items:ordered,total:items.length,translated:translated.length});
    }
  }

  const total = pages.length + pending.length;
  const counts = {
    sidebarCount:section.pages.length,
    catalogueOnlyPinnedMdxCount:total + excluded,
    catalogueOnlyFoundInLiveLandingPages:total,
    catalogueOnlyNotFoundInLiveLandingPages:excluded,
    pinnedIntegrationMdxCount:section.pages.length + total + excluded,
    liveLandingLinksWithoutPinnedMdx:liveLinksWithoutPinnedMdx.length,
  };
  for (const [key, value] of Object.entries(counts)) {
    if (summary[key] !== value) throw new Error('Integration catalogue count disagrees with inventory: ' + key);
  }

  return {
    route:INTEGRATION_CATALOGUE_ROUTE, version:section.version, parents, sourceAliases, categories, pages, pending,
    report:{total,translated:pages.length,pending:pending.length,notInVerifiedCatalogues:excluded,
      linkedWithoutPinnedSource:liveLinksWithoutPinnedMdx.length,
      categories:Object.fromEntries(categories.map(group => [group.slug,{
        total:group.total, translated:group.translated, pending:group.total-group.translated,
      }]))},
  };
}
