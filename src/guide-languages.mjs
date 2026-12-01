import { hrefPage } from './template.mjs';

export const PYTHON_GUIDE = 'python';
export const TYPESCRIPT_GUIDE = 'typescript';
export const TYPESCRIPT_OVERVIEW = '/docs/typescript/overview/';
export const PYTHON_OVERVIEW = '/docs/overview/';
export const COVERAGE_ANCHOR = 'translation-coverage';

// In the pinned upstream inventory, the 60 LangChain sidebar entries and 11
// supplementary Learn entries have a one-to-one TypeScript counterpart. The
// upstream section uses `javascript` in URLs, including the JS changelog slug.
export function typescriptGuideInventory(inventory) {
  const toSlug = slug => slug === 'changelog-py' ? 'changelog-js' : slug;
  const localSlug = slug => `typescript/${toSlug(slug)}`;
  const remapURL = source => source?.replace(/^https:\/\/docs\.langchain\.com\/oss\/python\//, 'https://docs.langchain.com/oss/javascript/')
    .replace(/\/changelog-py(?=[./#?]|$)/, '/changelog-js');
  const page = input => {
    if (!/^https:\/\/docs\.langchain\.com\/oss\/python\//.test(input.source)) throw new Error(`No pinned TypeScript counterpart for ${input.slug}`);
    const { sourceMarkdown, sourcePath: _sourcePath, ...fields } = input;
    return {
      ...fields,
      slug: localSlug(input.slug),
      pairSlug: input.slug,
      source: remapURL(input.source),
      // Avoid assuming a shared source file or redirected changelog article.
      ...(input.slug !== 'changelog-py' && sourceMarkdown ? {sourceMarkdown: remapURL(sourceMarkdown)} : {}),
    };
  };
  const group = section => ({
    ...section,
    pages:(section.pages || []).map(page),
    children:(section.children || []).map(group),
    items:section.items?.map(item => item.type === 'page' ? {...item,slug:localSlug(item.slug)} : item),
  });
  return {sections: (inventory.sections || []).map(group), pages: inventory.pages?.map(page)};
}

export function guideChoices(page, {python, typescript}, docs = new Map(), currentRoute) {
  const current = page?.guideLanguage || PYTHON_GUIDE;
  const pair = page?.pairSlug || page?.slug || 'overview';
  const matchingChoices = [
    {id:PYTHON_GUIDE, label:'Python', route:PYTHON_OVERVIEW, page:python.get(pair)},
    {id:TYPESCRIPT_GUIDE, label:'TypeScript', route:TYPESCRIPT_OVERVIEW, page:typescript.get(pair)},
  ];
  const sourceDoc = docs.get(page?.slug);
  return matchingChoices.map(choice => {
    const active = choice.id === current;
    const translated = choice.page?.status === 'translated';
    const fallback = !active && !translated && pair !== 'overview';
    const destination = translated ? hrefPage(choice.page) : choice.route;
    const pairedDoc = translated && !active ? docs.get(choice.page.slug) : null;
    const anchors = sourceDoc && pairedDoc ? sourceDoc.toc.filter(({id}) => pairedDoc.ids.has(id)).map(({id}) => id) : [];
    return {
      id: choice.id, label: choice.label, active, fallback, anchors,
      href: active && currentRoute ? currentRoute : fallback && choice.id === TYPESCRIPT_GUIDE ? `${destination}#${COVERAGE_ANCHOR}` : destination,
    };
  });
}
