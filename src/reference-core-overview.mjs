import { Lexer } from 'marked';
import { escapeHTML as E, icons } from './template.mjs';

const pythonSections = new Map([
  ['section-description', 'overview'], ['section-classes', 'class'],
  ['section-functions', 'function'], ['section-modules', 'module'], ['section-types', 'type'],
]);
const typescriptSections = new Map([
  ['section-description', 'overview'], ['section-classes', 'class'],
  ['section-functions', 'function'], ['section-modules', 'export'],
  ['section-interfaces', 'interface'], ['section-types', 'type'],
]);
const cardLabels = {class:'类', function:'函数', module:'模块', export:'导出', interface:'接口', type:'类型'};

const badges = [
  ['version','https://pypi.org/project/langchain-core/#history',null],
  ['license','https://opensource.org/licenses/MIT',['许可','MIT']],
  ['downloads','https://pypistats.org/packages/langchain-core',['下载','2.3G']],
  ['social','https://x.com/langchain_oss',['关注 @LangChain']],
];

function renderBadges(html, version) {
  if (!version) return html;
  return html.replace(/(<h3 id="️-langchain-core">[^\n]*<\/h3>\n)<p>([^\n]*)<\/p>/u,(whole, heading, paragraph)=>{
    const links = [...paragraph.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)];
    if (links.length !== badges.length || badges.some(([,href],i)=>links[i][1]!==href)) return whole;
    const items = badges.map(([kind,href,labels],i)=>{
      const parts = labels || [`v${version.replace(/^v/i,'')}`];
      // Keep the upstream downloads snapshot local; the link shows current stats.
      const label = kind==='downloads' ? `${links[i][2]}（2026-11-15 快照：2.3G）` : kind==='version' ? `${links[i][2]}（${parts[0]}）` : links[i][2];
      return `<a class="ref-core-badge ref-core-badge-${kind}" href="${E(href)}" aria-label="${E(label)}"${kind==='downloads'?` title="${E(label)}"`:''}>${parts.map(part=>`<span>${E(part)}</span>`).join('')}</a>`;
    });
    return `${heading}<div class="ref-core-badges">${items.join('')}</div>`;
  });
}

function renderCardList(html, kind) {
  // Only transform the flat index lists emitted by the Markdown renderer.
  // Their original links have already been sanitized and localized by the
  // reference route resolver. Leave any nested list or prose list intact.
  const unwrapped = /^\s*<ul>\n((?:<li>[^\n]*<\/li>\n)+)<\/ul>\s*$/u.exec(html);
  if (!unwrapped) return html;
  const rows = [...unwrapped[1].matchAll(/^<li>(.*?)<\/li>$/gm)];
  const cards = rows.map(([,row])=>{
    const name = /^(?:<a (href="[^"]+"(?: title="[^"]*")?)><code>([^<]+)<\/code><\/a>|<code>([^<]+)<\/code>)([\s\S]*)$/u.exec(row);
    if (!name) return null;
    const [,link,linkedTitle,plainTitle,tail] = name;
    const namespace = /^（<code>([^<]+)<\/code>）/u.exec(tail);
    const description = tail.slice(namespace?.[0].length || 0).replace(/^[：:]/u,'').trim();
    // A whole card is a link. Do not create nested links if the prose contains
    // a linked citation; preserve the original Markdown list in that case.
    if (/<a\b/i.test(description)) return null;
    const inner = `<div class="ref-core-card-title"><span class="ref-core-card-kind">${cardLabels[kind]}</span><strong><bdi>${linkedTitle||plainTitle}</bdi></strong>${namespace?`<code class="ref-core-card-namespace">${namespace[1]}</code>`:''}${link?icons.chevron:''}</div>${description?`<p class="ref-core-card-description">${description}</p>`:''}`;
    return `<li>${link?`<a class="ref-core-card" ${link}>${inner}</a>`:`<div class="ref-core-card">${inner}</div>`}</li>`;
  });
  return cards.some(card=>!card) ? html : `<ul class="ref-core-cards" role="list">${cards.join('')}</ul>\n`;
}

export function coreReferenceOverview(page, language, headingIcons, bookIcon, version) {
  if (page.kind!=='package' || page.slug!=='langchain-core') return null;
  const sections = language.id==='python'?pythonSections:language.id==='javascript'?typescriptSections:null;
  if (!sections) return null;
  const headings = new Map(page.doc.toc.filter(item=>item.depth===2).map(item=>[item.id,item]));
  if ([...sections.keys()].some(id=>!headings.has(id))) return null;
  const counts = new Map();
  let heading;
  for (const token of Lexer.lex(page.rawBody)) {
    if (token.type==='heading') heading = token.depth===2 ? /\{#([^}]+)\}\s*$/.exec(token.text)?.[1] : undefined;
    else if (heading && token.type==='list') counts.set(heading,(counts.get(heading)||0)+token.items.length);
  }
  const toc = [...sections].map(([id,kind])=>({...headings.get(id),kind,...(kind!=='overview'&&counts.has(id)?{count:counts.get(id)}:{})}));
  const html = page.doc.html.split(/(?=<h2 id=")/u).map(chunk=>{
    const section = /^(<h2 id="([^"]+)">)([^\n]*<\/h2>\n)([\s\S]*)$/u.exec(chunk);
    const kind = sections.get(section?.[2]);
    if (!kind) return chunk;
    const [,opening,id,title,body] = section;
    const icon = kind==='overview' ? bookIcon : headingIcons[kind];
    const content = kind==='overview' ? language.id==='python'?renderBadges(body,version):body : renderCardList(body,kind);
    return `<section class="ref-core-section" data-core-kind="${kind}" aria-labelledby="${id}">${opening}${icon}${title}${content}</section>\n`;
  }).join('');
  return {html,toc};
}
