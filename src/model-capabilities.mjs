import { tablerCardGlyphs } from './documentation-card-glyphs.mjs';

const capabilities = new Map([
  ['tool-calling','hammer'],
  ['structured-output','layout-grid'],
  ['multimodal','photo'],
  ['reasoning','brain'],
]);
const icon = name => `<svg class="model-capability-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${tablerCardGlyphs.get(name)}</svg>`;
const introList = /(^|\n)((?:<p>[^\n]*<\/p>\n)+)<ul>\n((?:<li>[^\n]*<\/li>\n){4})<\/ul>\n((?:<p>[^\n]*<\/p>\n)+)/g;
const itemLink = /<li>(<a href="#([^"]+)")/g;
const methodArrow = /(<a class="doc-card doc-card--horizontal" href="#(?:invoke|stream|batch)"><span class="doc-card-arrow">)<svg[^]*?<\/svg>/g;
const arrow = '<svg width="12" height="12" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14.25 3.75 3.75 14.25m.96-10.5h9.54v9.54"/></svg>';

export function renderModelCapabilities(html, slug) {
  if (slug !== 'models') return html;
  return html.replace(introList, (whole, lead, before, list, after) => {
    // Anchor order identifies the capabilities list without depending on localized wording.
    const anchors = [...list.matchAll(itemLink)].map(m => m[2]);
    if (anchors.length !== capabilities.size || [...capabilities.keys()].some((key, i) => anchors[i] !== key)) return whole;
    const items = list.replace(itemLink, (_match, link, key) => `<li>${icon(capabilities.get(key))}${link}`);
    return `${lead}<div class="model-intro">\n${before}<ul class="model-capabilities" role="list">\n${items}</ul>\n${after}</div>\n`;
  }).replace(methodArrow, (_match, before) => before+arrow);
}
