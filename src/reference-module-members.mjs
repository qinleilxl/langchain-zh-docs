import { Lexer } from 'marked';
import { officialReferenceURL, validReferenceSlug } from './reference-inventory.mjs';
import { escapeHTML as E, icons } from './template.mjs';

const groupKinds = new Map([
  ['properties', {kind:'attribute',badge:'属性',letter:'A'}],
  ['functions', {kind:'function',badge:'函数',letter:'F'}],
  ['classes', {kind:'class',badge:'类',letter:'C'}],
  ['type-aliases', {kind:'type-alias',badge:'类型别名',letter:'T'}],
  ['modules', {kind:'module',badge:'模块',letter:'M'}],
]);
const sourcePrefix = '/python/';
const member = /^<span id="(member-([A-Za-z_][\w]*)-(\d+))"><\/span>\[`([A-Za-z_][\w]*)(?:\(\)|: ([A-Za-z_][\w]*))?`\]\((https:\/\/[^\s)]+)\)$/u;
const inlineCode = value => E(value).replace(/`([^`]+)`/g,'<code>$1</code>');

export function referenceModuleMembers(page, language, resolve) {
  if (language.id!=='python' || page.kind!=='module' || page.slug!=='langchain-core/messages') return null;

  // The translated Markdown owns the official member order, IDs, and routes.
  // Use the member view only for that structured list; never drop other prose.
  const groups=[];
  const tokens=Lexer.lex(page.rawBody).filter(token=>token.type!=='space');
  const groupStart=tokens.findIndex(token=>token.type==='heading' && token.depth===2);
  if (groupStart<0 || tokens.length-groupStart!==groupKinds.size*2) return null;
  const headingTitles=new Map(page.doc.toc.map(item=>[item.id,item.title]));
  const seen=new Set();
  for (let i=groupStart;i<tokens.length;i+=2) {
    const heading=tokens[i], list=tokens[i+1];
    const id=/\s+\{#([\w-]+)\}$/.exec(heading.text || '')?.[1];
    const group=groupKinds.get(id), title=headingTitles.get(id);
    if (heading.type!=='heading' || heading.depth!==2 || !group || !title || seen.has(id) || list.type!=='list' || list.ordered) return null;
    seen.add(id);
    const rows=[];
    for (const [index,item] of list.items.entries()) {
      const match=member.exec(item.text);
      if (!match) return null;
      const [,anchor,name,ordinal,label,type,source]=match;
      const url=officialReferenceURL(source);
      const slug=url?.pathname.startsWith(sourcePrefix)?url.pathname.slice(sourcePrefix.length):'';
      if (name!==label || String(index)!==ordinal || !page.doc.ids.has(anchor) || !validReferenceSlug('python',slug) ||
          !slug.endsWith('/'+name) || url.search || url.hash) return null;
      const href=resolve(source);
      const description=href ? language.bySlug.get(slug)?.description : '';
      rows.push({anchor,name,type,href:href||source,description});
    }
    groups.push({id,title,...group,rows});
  }
  const firstGroup=page.doc.html.indexOf(`<h2 id="${groups[0].id}">`);
  if (firstGroup<0) return null;
  return {groups,intro:page.doc.html.slice(0,firstGroup).trim()};
}

export function renderReferenceModuleCards(groups) {
  return `<div class="ref-members-groups">${groups.map(({id,title,kind,badge,rows})=>`
    <section data-member-kind="${kind}" aria-labelledby="${E(id)}"><h2 id="${E(id)}">${E(title)}<a href="#${E(id)}" class="heading-anchor" aria-label="链接到：${E(title)}">${icons.hash}</a></h2>
    <div class="ref-members-cards">${rows.map(row=>`<a class="ref-members-card" id="${E(row.anchor)}" href="${E(row.href)}"><span class="ref-members-badge">${E(badge)}</span><span class="ref-members-card-body"><span class="ref-members-card-name"><code>${E(row.name)}</code>${row.type?`<code class="ref-members-card-type">: ${E(row.type)}</code>`:''}</span>${row.description?`<span class="ref-members-card-description">${inlineCode(row.description)}</span>`:''}</span>${icons.chevron}</a>`).join('')}</div></section>`).join('')}</div>`;
}

export function renderReferenceModuleContents(groups) {
  return `<div class="ref-members-toc">${groups.map(({kind,title,rows,letter,badge})=>`
    <details open data-member-kind="${kind}"><summary>${icons.chevron}<span>${E(title)}</span></summary>
    <ul>${rows.map(({anchor,name})=>`<li><a href="#${E(anchor)}"><span class="ref-members-toc-mark" title="${E(badge)}" aria-hidden="true">${letter}</span><code>${E(name)}</code></a></li>`).join('')}</ul></details>`).join('')}</div>`;
}
