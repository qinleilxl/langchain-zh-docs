import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { canonicalPath, markdownToDocument, readFrontmatter } from './markdown.mjs';

const officialOrigin = 'https://docs.langchain.com';
const defaultContentDir = fileURLToPath(new URL('../content/', import.meta.url));

export const SECTION_HUBS = Object.freeze([
  ['overview', 'Overview', '构建概览', '/build-overview'],
  ['managed-deep-agents', 'Managed Deep Agents', '托管版 Deep Agents', '/langsmith/python/managed-deep-agents-overview'],
  ['deep-agents', 'Deep Agents', 'Deep Agents 概览', '/oss/python/deepagents/overview'],
  ['langgraph', 'LangGraph', 'LangGraph 概览', '/oss/python/langgraph/overview'],
  ['openwiki', 'OpenWiki', 'OpenWiki 概览', '/oss/openwiki/overview'],
  ['integrations', 'Integrations', 'Python 集成', '/oss/python/integrations/providers/overview'],
  ['learn', 'Learn', '学习指南', '/oss/python/learn'],
  ['contribute', 'Contribute', '参与贡献', '/oss/python/contributing/overview'],
].map(([slug, label, titleZh, sourcePath]) => Object.freeze({
  slug, label, titleZh, source: officialOrigin + sourcePath, route: '/sections/' + slug + '/',
})));

export async function loadSectionHubs({contentDir = defaultContentDir, sourceMap = new Map(), resolveReferenceLink, preferMapped = false, renderDocument} = {}) {
  const pages = await Promise.all(SECTION_HUBS.map(async hub => {
    const markdown = await fs.readFile(path.join(contentDir, 'top-sections', hub.slug + '.md'), 'utf8');
    const [meta, body] = readFrontmatter(markdown);
    if (!meta.descriptionZh || (body.match(/\p{Script=Han}/gu)?.length || 0) < 200) {
      throw new Error('Missing substantive Chinese guide: ' + hub.slug);
    }
    return {
      ...hub,
      product: hub.slug,
      title: hub.label,
      description: meta.descriptionZh,
      sectionTitle: hub.titleZh,
      status: 'guide',
      originalBody: body,
    };
  }));

  // Load all routes first so links between the guides resolve locally in either direction.
  for (const page of pages) {
    const key = canonicalPath(new URL(page.source).pathname);
    if (!preferMapped || !sourceMap.has(key)) sourceMap.set(key, page);
  }
  return pages.map(page => ({page, doc: renderDocument ? renderDocument(page) : markdownToDocument(page.originalBody, {...page, resolveReferenceLink}, sourceMap)}));
}
