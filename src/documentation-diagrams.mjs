import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { documentationDisclosure } from './documentation-accordions.mjs';
import { escapeHTML as E } from './template.mjs';

const diagrams = JSON.parse(readFileSync(new URL('../data/documentation-diagrams.json', import.meta.url), 'utf8'));

const icons = {
  expand: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7"/>',
  contract: '<path d="M20 4l-7 7m0-6v6h6M4 20l7-7m-6 0h6v6"/>',
  up: '<path d="m5 15 7-7 7 7"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  reset: '<path d="M4 6v5h5M4.5 10a8 8 0 1 1 1.8 8.5"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  'zoom-in': '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5M7.5 10.5h6m-3-3v6"/>',
  'zoom-out': '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5M7.5 10.5h6"/>',
};

const icon = name => `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const actions = [
  ['expand','全屏查看'],
  ['up','上移视图','ArrowUp'],
  ['zoom-in','放大','+'],
  ['left','左移视图','ArrowLeft'],
  ['reset','重置视图','0'],
  ['right','右移视图','ArrowRight'],
  ['down','下移视图','ArrowDown'],
  ['zoom-out','缩小','-'],
];

const controls = actions.map(([name,label,key]) =>
  `<button type="button" data-diagram-action="${name}" title="${label}" aria-label="${label}"${key ? ` aria-keyshortcuts="${key}"` : ' aria-haspopup="dialog"'}>${icon(name)}${name==='expand' ? icon('contract') : ''}</button>`
).join('');

export function renderDocumentationDiagram(pageSlug, source, codeFigure, assets) {
  const baseSlug = pageSlug?.startsWith('typescript/') ? pageSlug.slice('typescript/'.length) : null;
  const local = Object.hasOwn(diagrams, pageSlug) ? diagrams[pageSlug] : null;
  const shared = baseSlug && Object.hasOwn(diagrams, baseSlug) ? diagrams[baseSlug] : null;
  if (!local && !shared) return null;
  const hash = createHash('sha256').update(source).digest('hex');
  const diagram = local?.[hash] ?? shared?.[hash];
  if (!diagram) return null;
  const {src, darkSrc, alt, width, height} = diagram;
  const img = (path, theme) => {
    assets.add(path);
    return `<img class="doc-diagram-${theme}" src="${E(path)}" alt="${E(alt)}" width="${width}" height="${height}" draggable="false" loading="lazy" decoding="async">`;
  };
  const sourceDisclosure = documentationDisclosure('查看 Mermaid 源码', codeFigure, 'diagram-source');
  return `<figure class="doc-diagram"><div class="doc-diagram-view${width/height>3 ? ' doc-diagram-view--wide' : ''}"><div class="doc-diagram-stage">${img(src,'light')}${img(darkSrc,'dark')}</div><div class="doc-diagram-controls" role="group" aria-label="流程图操作" hidden>${controls}</div><span class="visually-hidden" role="status"></span></div><dialog class="doc-diagram-dialog" aria-label="全屏流程图"></dialog>${sourceDisclosure}</figure>\n`;
}
