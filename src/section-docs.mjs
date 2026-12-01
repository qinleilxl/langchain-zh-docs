import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SECTION_HUBS } from './section-hubs.mjs';
import { canonicalPath, readFrontmatter } from './markdown.mjs';
import { hrefPage } from './template.mjs';
import { loadIntegrationCatalogue } from './integration-catalogue.mjs';

const defaultContentDir = fileURLToPath(new URL('../content/', import.meta.url));
const defaultInventory = fileURLToPath(new URL('../data/section-inventory.json', import.meta.url));
const slugRE = /^[A-Za-z0-9][A-Za-z0-9_-]*(?:\.[A-Za-z0-9_-]+)*(?:\/[A-Za-z0-9][A-Za-z0-9_-]*(?:\.[A-Za-z0-9_-]+)*)*$/u;
export const sectionTitleText = value => typeof value === 'string' && value.trim() && !/[\0-\x1f]/u.test(value) ? value.trim() : '';
const published = item => item.status === 'translated';
const hanCount = value => value.match(/\p{Script=Han}/gu)?.length || 0;
const missingBody = /\b(?:TBD|TODO\s+TRANSLATE|COMING SOON|NOT (?:YET )?TRANSLATED)\b|(?:^|\n)\s*(?:待翻译|待补充)\s*(?:\n|$)/iu;

function official(value, external = false) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    if (!external && (url.hostname !== 'docs.langchain.com' || url.hash || url.search || !url.pathname.startsWith('/'))) return null;
    return url;
  } catch { return null; }
}

const sourceKeyOf = url => (url.hostname === 'docs.langchain.com' ? '' : url.origin) + canonicalPath(url.pathname);
function pinnedExternal(value) {
  const url = official(value, true);
  return url && !url.hash && !url.search && (url.hostname === 'academy.langchain.com' ||
    url.hostname === 'github.com' && url.pathname.startsWith('/langchain-ai/')) ? url : null;
}

function cleanUntranslatedCode(value) {
  let fence;
  return value.split('\n').flatMap(line => {
    const marker = /^(?:\s*> ?)*\s*(`{3,}|~{3,})(.*)$/u.exec(line);
    if (fence) {
      if (marker?.[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = undefined;
      return [];
    }
    if (marker) { fence = marker[1]; return []; }
    return [line];
  }).join('\n');
}

async function articleFile(directory, slug) {
  const files = await Promise.all(['.md', '.mdx'].map(async ext => {
    try { return await fs.readFile(path.join(directory, slug + ext), 'utf8'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; return null; }
  }));
  if (files.every(value => value !== null)) throw new Error('Duplicate .md and .mdx section content: ' + slug);
  return files[0] ?? files[1];
}

async function translatedArticle(directory, slug, acceptsSource, base) {
  const markdown = await articleFile(directory, slug);
  if (markdown === null) return null;
  const [meta, body] = readFrontmatter(markdown);
  // A file's presence is not permission to publish its first draft.
  if (meta.status !== 'translated') return null;
  const key = base.slug.replace(/^sections\//u,'');
  if (!acceptsSource(meta.source)) throw new Error('Translation source does not match inventory: ' + key);
  const titleZh = sectionTitleText(meta.titleZh);
  const titleEn = sectionTitleText(meta.title);
  const prose = cleanUntranslatedCode(body);
  if (!titleZh || !titleEn || hanCount(prose) < 20 || missingBody.test(prose)) {
    throw new Error('Unfinished Chinese section content: ' + key);
  }
  return {
    ...base, title:titleEn, titleZh, status:'translated', description:sectionTitleText(meta.descriptionZh), originalBody:body,
  };
}

async function contentSlugs(directory, prefix = '') {
  let files;
  try { files = await fs.readdir(directory, { withFileTypes: true }); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
  const result = [];
  for (const entry of files) {
    if (entry.isDirectory()) result.push(...await contentSlugs(path.join(directory, entry.name), prefix + entry.name + '/'));
    else if (entry.isFile() && /\.mdx?$/i.test(entry.name)) result.push(prefix + entry.name.replace(/\.mdx?$/i, ''));
  }
  return result;
}

function validateVersion(inventory) {
  const version = typeof inventory.commit === 'string' && /^[a-f0-9]{40}$/u.test(inventory.commit) ? inventory.commit : '';
  const repo = inventory.repo === 'langchain-ai/docs' ? 'https://github.com/langchain-ai/docs' : inventory.repo;
  if (!version || !['https://github.com/langchain-ai/docs', 'https://github.com/langchain-ai/docs/'].includes(repo)) {
    throw new Error('Section navigation must identify a pinned langchain-ai/docs commit');
  }
  return {repo: repo.replace(/\/$/u, ''), commit: version};
}

export async function loadSectionDocs({inventoryFile = defaultInventory, catalogueInventoryFile, contentDir = defaultContentDir, guideSources = new Map()} = {}) {
  const inventory = JSON.parse(await fs.readFile(inventoryFile, 'utf8'));
  const version = validateVersion(inventory);
  if (!Array.isArray(inventory.sections)) throw new Error('Missing section inventory');
  const bySection = new Map();
  for (const input of inventory.sections) {
    if (!SECTION_HUBS.some(hub => hub.slug === input?.slug) || bySection.has(input.slug)) throw new Error('Unknown or repeated section: ' + input?.slug);
    bySection.set(input.slug, input);
  }
  const allChapters = [];
  const officialEntries = new Map();
  const pending = [];
  const guideRoutes = new Map([...guideSources.values()].map(guide => [hrefPage(guide), guide]));
  const reports = {};
  const sections = new Map();
  const declaredRoutes = new Map();
  const sharedPages = [];
  const expectedFiles = new Set();
  for (const hub of SECTION_HUBS) {
    const input = bySection.get(hub.slug);
    if (!Array.isArray(input?.items) || !input.items.length) throw new Error('Empty or missing official section tree: ' + hub.slug);
    const directory = path.join(contentDir, 'sections', hub.slug);
    const bySlug = new Map();
    const bySource = new Map();
    const title = sectionTitleText(input.title) || hub.label;
    const titleZh = sectionTitleText(input.titleZh) || hub.titleZh;
    async function walk(nodes, groupLabels = []) {
      return Promise.all(nodes.map(async node => {
        const label = sectionTitleText(node?.title);
        const chineseLabel = sectionTitleText(node?.titleZh) || label;
        if (!label) throw new Error('Missing navigation title in ' + hub.slug);
        if (node.type === 'group') {
          if (!Array.isArray(node.items) || !node.items.length) throw new Error('Empty navigation group: ' + hub.slug + '/' + label);
          return { type:'group', title:label, titleZh:chineseLabel, items:await walk(node.items, [...groupLabels, chineseLabel]) };
        }
        if (node.type === 'external') {
          const source = official(node.source, true);
          if (!source) throw new Error('Invalid external resource: ' + hub.slug + '/' + label);
          return { type:'external', title:label, titleZh:chineseLabel, source:source.href, status:'external' };
        }
        if (node.type !== 'page' || !slugRE.test(node.slug || '')) throw new Error('Invalid navigation entry: ' + hub.slug + '/' + node.slug);
        const navigationSource = official(node.source);
        const source = node.sourceKind === 'external' && node.canonicalSource === node.externalSource
          ? pinnedExternal(node.canonicalSource) : node.canonicalSource ? official(node.canonicalSource) : navigationSource;
        if (!source || !navigationSource) throw new Error('Invalid page source: ' + hub.slug + '/' + node.slug);
        const sourceKey = sourceKeyOf(source);
        if (bySlug.has(node.slug)) {
          const previous = bySlug.get(node.slug);
          if (previous.sourceKey !== sourceKey) throw new Error('Conflicting section slug: ' + hub.slug + '/' + node.slug);
          return {...await previous.item, title:label, titleZh:sectionTitleText(node.titleZh) || (await previous.item).titleZh};
        }
        if (bySource.has(sourceKey)) throw new Error('One canonical source has several slugs in ' + hub.slug + ': ' + sourceKey);
        const key = hub.slug + '/' + node.slug;
        const slug = 'sections/' + key;
        const route = '/' + slug + '/';
        const sourceLabel = sectionTitleText(node.titleZh);
        if (node.route && node.route !== (node.sharedRoute || node.existingRoute || route)) throw new Error('Incorrect section route in inventory: ' + key);
        const pageBase = {type:'page', slug, route, targetRoute:node.sharedRoute || node.existingRoute || route, source:source.href, navigationSource:navigationSource.href, title:label, titleZh:sourceLabel || label};
        if (!node.sharedRoute && !node.existingRoute) expectedFiles.add(key);
        const item = (async () => {
          if (node.sharedRoute) {
            const sharedPage = {...pageBase, route:undefined, status:'pending'};
            sharedPages.push({ page:sharedPage, route:node.sharedRoute, sourceKey });
            return sharedPage;
          }
          const existing = guideRoutes.get(node.existingRoute);
          if (node.existingRoute) {
            if (!existing || hrefPage(existing) !== node.existingRoute) throw new Error('Missing existing guide route for ' + key + ': ' + node.existingRoute);
            if (existing.status !== 'translated') return {...pageBase, route:undefined, status:'pending'};
            return {...pageBase, titleZh:sourceLabel || existing.titleZh || label, slug:existing.slug, route:hrefPage(existing), status:'translated', reused:true};
          }
          return await translatedArticle(directory, node.slug, value => {
            const mdSource = official(value) || (node.sourceKind === 'external' ? pinnedExternal(value) : null);
            return mdSource && [sourceKey,sourceKeyOf(navigationSource)].includes(sourceKeyOf(mdSource));
          }, {
            ...pageBase, product:hub.slug,
            sectionTitle:groupLabels.at(-1) || hub.titleZh, sectionTrail:groupLabels, sectionRoot:hub.route,
          }) || {...pageBase, route:undefined, status:'pending'};
        })();
        bySlug.set(node.slug, {sourceKey, item});
        bySource.set(sourceKey, node.slug);
        if (!node.sharedRoute && !node.existingRoute) declaredRoutes.set(route, {item, sourceKey});
        return item;
      }));
    }
    const items = await walk(input.items);
    const pages = await Promise.all([...bySlug.values()].map(value => value.item));
    const section = {...hub, title, titleZh, items, pages, version};
    if (!pages.length) throw new Error('No document leaves in section ' + hub.slug);
    sections.set(hub.slug, section);
  }
  for (const {page,route,sourceKey} of sharedPages) {
    const target = declaredRoutes.get(route);
    if (!target || target.sourceKey !== sourceKey) throw new Error('Missing or mismatched shared translation: ' + page.slug + ' -> ' + route);
    const article = await target.item;
    if (published(article)) {
      Object.assign(page, {titleZh:page.titleZh === page.title ? article.titleZh : page.titleZh, route, status:'translated', reused:true});
    }
  }
  for (const section of sections.values()) {
    const translationCount = section.pages.filter(published).length;
    section.coverage = {translated:translationCount,total:section.pages.length,pending:section.pages.length-translationCount,reused:section.pages.filter(p => p.reused).length};
    reports[section.slug] = section.coverage;
    for (const page of section.pages) {
      if (!published(page)) pending.push({slug:page.slug, source:page.source});
      else if (!page.reused) {
        allChapters.push(page);
        for (const url of [page.source,page.navigationSource]) {
          const source = new URL(url);
          if (source.hostname !== 'docs.langchain.com') continue;
          const key = sourceKeyOf(source);
          if (!guideSources.has(key) && !officialEntries.has(key)) officialEntries.set(key, page);
        }
      } else {
        const article = page.route.startsWith('/sections/') ? await declaredRoutes.get(page.route).item : guideRoutes.get(page.route);
        const key = canonicalPath(new URL(page.navigationSource).pathname);
        if (!guideSources.has(key) && !officialEntries.has(key)) officialEntries.set(key, article);
      }
    }
  }
  let integrationCatalogue;
  if (catalogueInventoryFile) {
    const section = sections.get('integrations');
    const directory = path.join(contentDir,'sections','integrations');
    integrationCatalogue = await loadIntegrationCatalogue({
      inventoryFile:catalogueInventoryFile, section,
      loadArticle(relative, base) {
        expectedFiles.add('integrations/' + relative);
        return translatedArticle(directory,relative,value=>value===base.source,base);
      },
    });
    section.catalogue = integrationCatalogue;
    for (const page of integrationCatalogue.pages) {
      const key = sourceKeyOf(new URL(page.source));
      if (guideSources.has(key) || officialEntries.has(key)) throw new Error('Duplicate official source for integration detail: ' + page.source);
      officialEntries.set(key,page);
    }
  }
  const orphaned = (await contentSlugs(path.join(contentDir, 'sections'))).filter(slug=>!expectedFiles.has(slug));
  if (orphaned.length) throw new Error('Missing from the pinned section inventory or verified integration catalogue: ' + orphaned.join(', '));
  const leaves = [...sections.values()].flatMap(section=>section.pages);
  const translated = leaves.filter(published);
  const uniqueTargets = new Set(leaves.map(page=>page.targetRoute)).size;
  const uniqueTranslated = new Set(translated.map(page=>page.route)).size;
  return {
    sections, pages:allChapters, officialEntries, pending, integrationCatalogue,
    report:{...version, total:leaves.length, translated:translated.length, pending:pending.length,
      uniqueTargets, uniqueTranslated, uniquePending:uniqueTargets-uniqueTranslated,
      newPages:allChapters.length, sections:reports},
  };
}
