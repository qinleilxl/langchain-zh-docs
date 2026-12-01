import { createRequire } from 'node:module';
import { escapeHTML as E, icons, hrefPage } from './template.mjs';
import { renderCodeBlock } from './syntax.mjs';
import { documentationCardGroups } from './documentation-cards.mjs';
import { restoreDocumentationCardsAndSteps } from './documentation-card-step-mapping.mjs';
import { documentationFullExamples, renderQuotedAccordions, restoreFlattenedAccordions } from './documentation-accordions.mjs';
import { renderDocumentationTabs } from './documentation-tabs.mjs';
import { renderDocumentationDiagram } from './documentation-diagrams.mjs';
import { renderModelCapabilities } from './model-capabilities.mjs';
import { groupSectionExportCards, renderSectionExportCard, repairSectionExportQuotes } from './section-export.mjs';
const { Marked } = createRequire(import.meta.url)('marked');

export function readFrontmatter(raw) {
  const normalized=raw.replace(/^\ufeff/,'').replace(/\r\n?/g,'\n');
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(normalized);
  if (!match) return [{},normalized];
  const meta = {};
  for (const line of match[1].split('\n')) {
    const pair = /^([A-Za-z][\w-]*):\s*(.+)$/.exec(line);
    if (!pair) continue;
    let value = pair[2].trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      try { value = JSON.parse(value); } catch { value = value.slice(1,-1); }
    } else if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1,-1).replace(/''/g,"'");
    if (typeof value === 'string' && !['|','>'].includes(value)) meta[pair[1]]=value;
  }
  return [meta, normalized.slice(match[0].length)];
}
export const canonicalPath = s => s.replace(/\/(?:index)(?:\.mdx?)?\/?$/,'/').replace(/\.mdx?$/,'').replace(/\/$/,'') || '/';
export function toURL(value, page, sources, image=false, mapLocal=true) {
  if (typeof value !== 'string') return null;
  const raw = value.trim().replaceAll('&amp;', '&');
  if (!raw || /[\x00-\x1f\x7f]/.test(raw)) return null;
  if (raw.startsWith('#') && !image) return raw;
  if (raw.startsWith('/assets/') && !raw.split('/').includes('..')) return raw;
  if (!image && /^\/(?:docs|sections|reference)\//.test(raw) && !raw.split('/').includes('..')) return raw;
  let url;
  try { url = new URL(raw, page.source || 'https://docs.langchain.com/'); } catch { return null; }
  if (!/^https?:$/.test(url.protocol) || url.username || url.password) return null;
  if (!image && mapLocal && url.hostname === 'reference.langchain.com' && typeof page.resolveReferenceLink === 'function') {
    const mapped = page.resolveReferenceLink(url.href);
    if (mapped) return mapped;
  }
  if (!image && ['docs.langchain.com','python.langchain.com'].includes(url.hostname)) {
    const candidate = canonicalPath(url.pathname.replace(/^\/docs\/oss\//,'/oss/'));
    const integrationPath = url.hostname === 'docs.langchain.com' && page.integrationCatalogueAliases?.get(candidate);
    const mapped = sources.get(integrationPath || candidate);
    if (mapLocal && mapped && (!url.hash || !page.canMapSourceFragment || page.canMapSourceFragment(mapped, url))) return hrefPage(mapped)+url.search+url.hash;
    if (integrationPath) url.pathname=integrationPath;
    if (url.hostname==='docs.langchain.com' && !/\/llms(?:-full)?\.txt$/.test(url.pathname)) url.pathname=url.pathname.replace(/\.mdx?$/,'');
  }
  return url.href;
}

const noContents = /<(script|style|iframe|object|embed|noscript|svg|form)\b[\s\S]*?<\/\1\s*>/gi;
const simpleTags = new Set(['details','summary','div','span','kbd','sup','sub','br','b','i','strong','em','p','small','figure','figcaption','picture','ul','ol','li','table','thead','tbody','tr','th','td','pre','code','blockquote']);
function attrs(raw) {
  const out={};
  for (const m of raw.matchAll(/(?:^|\s)([\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>]+)))?/g)) out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  return out;
}
const idOK = id => id && /^[\p{L}\p{M}\p{N}_.:&/-]+$/u.test(id);
function sanitizeFragment(raw, page, sources, ids, assets) {
  return raw.replaceAll(noContents, '').replace(/<!--[\s\S]*?-->/g,'').split(/(<\/?[A-Za-z][\w-]*(?:\s[^<>]*?)?\s*\/?>)/g).map((part,i) => {
    if (i % 2 === 0) return E(part);
    const m = /^<(\/?)([\w-]+)([^<>]*)>$/.exec(part);
    if (!m) return '';
    const [,end, name, attrRaw] = m;
    const tag = name.toLowerCase();
    if (!simpleTags.has(tag) && !['a','img'].includes(tag)) return '';
    if (end) return ['img','br'].includes(tag) ? '' : `</${tag}>`;
    const a=attrs(attrRaw);
    let safe = '';
    if (idOK(a.id) && !ids.has(a.id)) {ids.add(a.id); safe+=` id="${E(a.id)}"`;}
    if (tag==='details') {
      if ('open' in a) safe+=' open';
      if (a.name && /^[\w-]{1,60}$/.test(a.name)) safe+=` name="${E(a.name)}"`;
    }
    if (tag==='a' && a.href) {
      const href=toURL(a.href,page,sources);
      if (href) safe+=` href="${E(href)}"`;
    }
    if (tag==='img') {
      const href=toURL(a.src,page,sources,true);
      if (!href) return '';
      if (href.startsWith('/assets/')) assets.add(href.split(/[?#]/)[0]);
      safe+=` src="${E(href)}" alt="${E(a.alt||'')}" loading="lazy" decoding="async"`;
      for(const key of ['width','height']) if (/^\d{1,4}$/.test(a[key])) safe+=` ${key}="${a[key]}"`;
    }
    return `<${tag}${safe}>`;
  }).join('');
}

const namedCallouts = {'说明':'note','提示':'tip','警告':'warning','注意':'caution','重要':'important','信息':'info'};
const calloutIcon = type => type === 'tip' ? '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><path d="M9 18h6m-5 3h4m-4-7v3m4-3v3m-2-13a5 5 0 0 0-3 9l1 1h4l1-1a5 5 0 0 0-3-9Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>' : icons.note;
function calloutHTML(type, inner, title='') {
  return `<aside class="callout callout-${type}"><span class="callout-icon">${calloutIcon(type)}</span><div class="callout-content">${title ? `<strong class="callout-label">${E(title)}</strong>` : ''}${inner}</div></aside>
`;
}
const copyCodeButton = `<button type="button" class="copy-button" data-copy-code aria-label="复制代码">${icons.copy}<span>复制</span></button>`;
function renderCodeTabs(html) {
  let sequence = 0;
  return html.replace(/<p><strong>按模型提供商查看示例<\/strong><\/p>\s*((?:<details(?: open)?>\s*<summary>[^<]+<\/summary>\s*<figure class="code-block">[\s\S]*?<\/figure>\s*<\/details>\s*){2,})/g, (_,run) => {
    const items = [...run.matchAll(/<details(?: open)?>\s*<summary>([^<]+)<\/summary>\s*<figure class="code-block">[^]*?(<pre\b[\s\S]*?<\/pre>)<\/figure>\s*<\/details>/g)];
    if (items.length < 2) return _;
    const id = 'providers-'+(++sequence);
    const buttons = items.map((item,i)=>`<button id="${id}-tab-${i}" type="button" role="tab" aria-controls="${id}-panel-${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" lang="en" data-tab-provider="${item[1]}">${item[1]}</button>`).join('');
    const panels = items.map((item,i)=>`<div id="${id}-panel-${i}" role="tabpanel" aria-labelledby="${id}-tab-${i}"${i===0?'':' hidden'}>${item[2]}</div>`).join('');
    return `<figure class="code-group"><div class="code-group-header"><div role="tablist" aria-label="模型提供商">${buttons}</div>${copyCodeButton}</div>${panels}</figure>
`;
  });
}
const callouts = { NOTE:'说明', TIP:'提示', IMPORTANT:'重要', WARNING:'警告', CAUTION:'注意', INFO:'信息', CHECK:'确认'};
function fenceTitle(info) {
  const title = /(?:^|\s)title=(?:"([^"]*)"|'([^']*)'|([^\s]+))/.exec(info);
  if (title) return (title[1] ?? title[2] ?? title[3]).trim();
  return info.split(/\s*(?:theme=|highlight=)/, 1)[0]
    .replace(/(?:^|\s)(?:icon=(?:"[^"]*"|'[^']*'|\S+)|(?:expandable|wrap|lineNumbers|linenos)(?=\s|$))/g, ' ')
    .trim().replace(/^["']|["']$/g, '').trim();
}
const strip = html => html.replace(/<[^>]*>/g,' ').replace(/&(?:quot|#39|apos);/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#\d+;|&[A-Za-z]+;/g,' ').replace(/\s+/g,' ').trim();
const stripInline = html => strip(html.replace(/<[^>]*>/g,''));
const plainHeading = html => stripInline(html).replace(/\s+([，。；：！？、）】])/gu,'$1');
const hslug = t => t.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu,' ').trim().replace(/[\s_]+/g,'-').replace(/-{2,}/g,'-') || 'section';
const normalize = text => text.normalize('NFKC').replace(/\s+/g,' ').trim();
export function markdownToDocument(raw, page, sources) {
  const sectionExport = page.slug?.startsWith('sections/');
  const exportedCards = sectionExport || page.slug?.startsWith('typescript/');
  if (sectionExport) raw = repairSectionExportQuotes(raw);
  raw = restoreFlattenedAccordions(restoreDocumentationCardsAndSteps(raw, page.slug), page.slug);
  const toc = [], ids = new Set(), assets=new Set();
  let firstH1 = true;
  let mk;
  const renderer = {
    heading(token) {
      if (token.depth === 1 && firstH1) {firstH1=false; return '';}
      const marker = /\s+\{#([\p{L}\p{M}\p{N}_.:@&/>“”‘’-]+)\}\s*$/u.exec(token.text);
      const inner = marker ? mk.parseInline(token.text.slice(0,marker.index)) : this.parser.parseInline(token.tokens);
      const title = plainHeading(inner);
      const englishPrefix = /^([A-Za-z0-9][A-Za-z0-9'’ ._-]+)\s*[（(]/u.exec(title)?.[1];
      const root = marker?.[1] || hslug(englishPrefix || title);
      let id = root;
      for (let i=2;ids.has(id);i++) id=root+'-'+i;
      ids.add(id);
      const depth = Math.max(2,token.depth);
      if (depth <= 4) toc.push({depth,id,title});
      return `<h${depth} id="${E(id)}">${inner}<a href="#${encodeURIComponent(id)}" class="heading-anchor" aria-label="${E('链接到：'+title)}">${icons.hash}</a></h${depth}>\n`;
    },
    code({text,lang}) {
      const [kind,...other]=(lang||'').trim().split(/\s+/);
      const safeLang=/^[A-Za-z0-9_+-]{1,26}$/.test(kind)? kind.toLowerCase():'';
      const label=fenceTitle(other.join(' '));
      const header=label ? `<figcaption><span>${E(label)}</span>${copyCodeButton}</figcaption>` : copyCodeButton;
      const figure = `<figure class="code-block">${header}${renderCodeBlock(text, safeLang)}</figure>\n`;
      return (safeLang === 'mermaid' ? renderDocumentationDiagram(page.slug,text,figure,assets) : null) ?? figure;
    },
    html({text}) { return sanitizeFragment(text,page,sources,ids,assets); },
    link({href,title,tokens}) {
      const content=this.parser.parseInline(tokens);
      const explicitEnglish = /(?:官方英文|英文原文|[（(](?:英文|English)[）)])/iu.test(plainHeading(content));
      const u=toURL(href,page,sources,false,!explicitEnglish);
      return !u ? content : `<a href="${E(u)}"${title?` title="${E(title)}"`:''}>${content}</a>`;
    },
    image({href,title,text}) {
      const u=toURL(href,page,sources,true);
      if (u?.startsWith('/assets/')) assets.add(u.split(/[?#]/)[0]);
      return !u ? E(text) : `<img src="${E(u)}" alt="${E(text)}"${title?` title="${E(title)}"`:''} loading="lazy" decoding="async">`;
    },
    table(token) {
      const table=Object.getPrototypeOf(this).table.call(this,token);
      return `<div class="table-wrap" tabindex="0" role="region" aria-label="可横向滚动的表格">${table}</div>\n`;
    },
    blockquote(token) {
      if (exportedCards) {
        const card = renderSectionExportCard(token.text, md => mk.parse(md), title => mk.parseInline(title));
        if (card !== null) return card;
      }
      const accordion = renderQuotedAccordions(token.text, md => mk.parse(md), title => mk.parseInline(title), page.slug);
      if (accordion !== null) return accordion;
      const head=token.tokens[0];
      const type = /^\[!([A-Z]+)\](?:\s|$)/.exec(head?.text||'');
      const plainLabel = /^\*\*([^*]+)\*\*(?:[ \t]*\n|$)/.exec(token.text);
      if (plainLabel?.[1] === '文档索引') return `<details class="upstream-index"><summary>文档索引</summary>${mk.parse(token.text.slice(plainLabel[0].length).trim())}</details>\n`;
      if (plainLabel && Object.hasOwn(namedCallouts, plainLabel[1])) {
        const rest = token.text.slice(plainLabel[0].length).trim();
        if (rest) return calloutHTML(namedCallouts[plainLabel[1]], mk.parse(rest));
      }
      if (!type || !callouts[type[1]]) return `<blockquote>\n${this.parser.parse(token.tokens)}</blockquote>\n`;
      const rest = token.text.replace(/^\[![A-Z]+\][ \t]*/,'').trimStart();
      const title = page.slug === 'models' && type[1] === 'INFO' ? '' : callouts[type[1]];
      return calloutHTML(type[1].toLowerCase(), mk.parse(rest), title);
    }
  };
  mk=new Marked({gfm:true});
  mk.use({renderer, extensions:[
    documentationCardGroups(href => toURL(href,page,sources), (id,title,depth) => {ids.add(id); toc.push({id,title,depth});}),
    documentationFullExamples(page.slug),
  ]});
  const rendered = mk.parse(raw);
  const rawHtml = sectionExport ? groupSectionExportCards(rendered) : rendered;
  let indices = '';
  const baseHtml = renderCodeTabs(rawHtml.replace(/<details class="upstream-index">[\s\S]*?<\/details>/g, value=>{indices += value;return '';}))+indices;
  const html = renderModelCapabilities(renderDocumentationTabs(baseHtml, page.slug, {ids, copyCodeButton}), page.slug);
  const withoutCode = html.replace(/<figure class="code-(?:block|group)"[^>]*>[\s\S]*?<\/figure>/g,' ');
  const text=normalize(strip(withoutCode)).slice(0,26000);
  const code = [...html.matchAll(/<code(?:\s[^>]*)?>([\s\S]*?)<\/code>/g)].map(m => stripInline(m[1])).join(' ');
  return {html,toc,ids,assets,text,code:normalize(code).slice(0,18000)};
}
