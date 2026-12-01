import { REFERENCE_UPSTREAM, validReferenceSlug } from './reference-inventory.mjs';

// Only explicitly marked API category pages use cards. The Markdown remains a
// complete translation and the canonical URLs stay in a single source file.
const marker = '<!-- reference-category -->';
const prefix = REFERENCE_UPSTREAM+'/python/';
const groupKinds = Object.freeze({
  'section-classes': {kind:'class',label:'类'},
  'section-functions': {kind:'function',label:'函数'},
  'section-types': {kind:'type',label:'类型'},
  'section-constants': {kind:'constant',label:'常量',badge:'属性'},
});
const heading = /^## ([^\r\n]+) \{#(section-(?:classes|functions|types|constants))\}[ \t]*$/gmu;
const member = /^- \[`([A-Za-z_][\w]*)`\]\((https:\/\/reference\.langchain\.com\/python\/(?:[A-Za-z0-9_.-]+\/)+[A-Za-z_][\w]*)\)：(.+)$/u;

export function referenceCategoryContent(page, language) {
  const source = page?.rawBody?.trim();
  if(language?.id !== 'python' || page?.kind !== 'module' || !source?.startsWith(marker+'\n')) return null;
  const markdown = source.slice(marker.length).trim();
  const headings = [...markdown.matchAll(heading)];
  const fail = why => { throw new Error(`Invalid API reference category ${page.slug}: ${why}`); };
  if (!headings.length || !markdown.slice(0,headings[0].index).trim()) fail('missing overview or card groups');
  const seenGroups = new Set(), seenSources = new Set();
  const groups = headings.map(([line,label,id],index)=>{
    const group=groupKinds[id];
    const body=markdown.slice(headings[index].index+line.length,headings[index+1]?.index).trim();
    if (group.label!==label || seenGroups.has(id) || !body) fail('invalid group '+id);
    seenGroups.add(id);
    const rows=body.split('\n').filter(line=>line.trim()).map(line=>{
      const card=member.exec(line);
      if (!card) fail('invalid card in '+id);
      const [,name,source,rawDescription]=card;
      const description=rawDescription.trim();
      if (!source.startsWith(prefix) || !source.endsWith('/'+name) || !validReferenceSlug('python',source.slice(prefix.length)) ||
        !/\p{Script=Han}/u.test(description) || seenSources.has(source)) fail('invalid or duplicate card '+name);
      seenSources.add(source);
      return {name,source,description};
    });
    return {id,...group,rows};
  });
  return {markdown,groups};
}

export function categoryOverviewHTML(page, content, renderNotice) {
  const groupStart=page.doc.html.indexOf(`<h2 id="${content.groups[0].id}">`);
  if (groupStart < 0) throw new Error(`Missing rendered API reference category overview: ${page.slug}`);
  const html=page.doc.html.slice(0,groupStart).trim();
  // Preserve the distinction in the official pages: some have a titled note,
  // while others present the same information as an ordinary paragraph.
  return html.replace(/^<blockquote>\s*<p><strong>参考文档<\/strong><\/p>\s*([\s\S]+?)\s*<\/blockquote>/u,(_,inner)=>renderNotice('参考文档',inner));
}
