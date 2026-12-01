import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { escapeHTML as E } from './template.mjs';
import { detailTabLayouts, headingTabLayouts } from './documentation-tab-layouts.mjs';

// Verified against the official documentation's November 14, 2026 rendered
// tablists. The manifest contains only labels and fingerprints of local
// examples. No source or code is loaded from upstream at build or read time.
const codeLayouts = JSON.parse(readFileSync(new URL('../data/documentation-code-groups.json', import.meta.url), 'utf8'));
const unescape = text => text.replace(/&(#\d+|#x[\da-f]+|amp|lt|gt|quot|apos|nbsp);/gi, (all, entity) => {
  if (entity[0] === '#') {
    const n = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2),16) : Number(entity.slice(1));
    return Number.isInteger(n) && n>0 && n<0x110000 ? String.fromCodePoint(n) : all;
  }
  return {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:'\u00a0'}[entity.toLowerCase()] ?? all;
});
const trimTags = text => unescape(text.replace(/<[^>]*>/g,'')).trim();
const fingerprint = text => createHash('sha256').update(text.replace(/^\n+|\n+$/g,'')).digest('hex').slice(0,16);
const voidTags = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const hasClass = (node, name) => (node.attrs.class || '').split(/\s+/).includes(name);
const isHeading = node => /^h[1-6]$/.test(node.tag);

// Scan the already-sanitized, generated HTML into structural ranges, without
// serializing it or re-decoding source markup. Code panels reuse the original
// highlighted <pre> slice exactly, including newlines, entities and spans.
function scan(html) {
  const root = {tag:'#root', attrs:{}, start:0, end:html.length, open:0, close:html.length, children:[]};
  const stack = [root];
  for (const m of html.matchAll(/<!--[\s\S]*?-->|<(\/?)([A-Z][\w:-]*)((?:[^"'<>]|"[^"]*"|'[^']*')*)>/gi)) {
    if (!m[2]) continue;
    const [markup,closing,tagText,attributes] = m;
    const tag = tagText.toLowerCase();
    if (closing) {
      let i = stack.length-1;
      while (i>0 && stack[i].tag!==tag) i--;
      if (!i) continue;
      for (let j=stack.length-1;j>=i;j--) {
        stack[j].close = m.index;
        stack[j].end = m.index+(j===i?markup.length:0);
      }
      stack.length = i;
      continue;
    }
    const attrs = Object.create(null);
    for (const [,name,a,b,c] of attributes.matchAll(/\s+([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
      attrs[name] = unescape(a??b??c??'');
    }
    const open = m.index+markup.length;
    const node = {tag,attrs,start:m.index,end:open,open,close:open,children:[]};
    stack.at(-1).children.push(node);
    if (!voidTags.has(tag) && !/\/\s*>$/.test(markup)) stack.push(node);
  }
  for (const node of stack.slice(1)) {node.close=html.length;node.end=html.length;}
  return root;
}

const original = (html,node) => html.slice(node.start,node.end);
const body = (html,node) => html.slice(node.open,node.close);
function rewrite(html,find) {
  const changes=[];
  const visit = node => {
    find(node.children, changes);
    for (const child of node.children) visit(child);
  };
  visit(scan(html));
  let end=0,result='';
  for (const [start,to,value] of changes.sort((a,b)=>a[0]-b[0])) {
    if (start<end) continue;
    result+=html.slice(end,start)+value;
    end=to;
  }
  return result+html.slice(end);
}
const replaceRun = (changes,nodes,markup) => changes.push([nodes[0].start,nodes.at(-1).end,markup]);
const adjacent = (html,nodes) => nodes.every((node,i)=>!i || !html.slice(nodes[i-1].end,node.start).trim());
const isCode = node => node?.tag==='figure' && (hasClass(node,'code-block') || hasClass(node,'code-group'));
const isTrace = node => node && (node.tag==='blockquote' || hasClass(node,'doc-card') || hasClass(node,'doc-trace-card'));
const providerKey = title => ({
  'google':'google gemini','google genai':'google gemini','gemini':'google gemini','claude':'anthropic','claude (anthropic)':'anthropic',
  '其他供应商':'其他供应商',
})[title.toLowerCase()] || title.toLowerCase();
const providers = new Set(['openai','google gemini','anthropic','azure','aws bedrock','huggingface','openrouter','fireworks','baseten','ollama']);

function optionPanels(kind,id,items,label,sync,copy) {
  const className = kind==='code' ? 'code-group' : 'doc-tabs';
  const tag = kind==='code' ? 'figure' : 'section';
  const buttons = items.map(({label,key},i)=>
    `<button type="button" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-tab-key="${E(key??label)}">${E(label)}</button>`).join('');
  const tabs = `<div role="tablist" aria-label="${E(label)}">${buttons}</div>`;
  const panels = items.map(({html,label},i)=>
    `<div role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}"${kind==='content'?' tabindex="0"':''}><p class="doc-tab-fallback-label">${E(label)}</p>${html}</div>`).join('');
  return `<${tag} class="${className}" data-documentation-tabs${sync?` data-tab-sync="${E(sync)}"`:''}>${kind==='code'?`<div class="code-group-header">${tabs}${copy}</div>`:tabs}${panels}</${tag}>`;
}
function detailsItem(html,node) {
  if (node?.tag!=='details' || node.attrs.id || node.children[0]?.tag!=='summary') return;
  if (html.slice(node.open,node.children[0].start).trim()) return;
  const label = trimTags(body(html,node.children[0]));
  return {label, html:html.slice(node.children[0].end,node.close)};
}
function codeItem(html,node) {
  let figure=node, localLabel='';
  if (node?.tag==='details') {
    const details=detailsItem(html,node);
    if (!details || node.children.length!==2 || node.children[1].tag!=='figure' ||
        details.html.trim()!==original(html,node.children[1])) return;
    localLabel=details.label;
    figure=node.children[1];
  }
  if (!isCode(figure) || !hasClass(figure,'code-block') || Object.keys(figure.attrs).some(k=>k!=='class')) return;
  const pre=figure.children.find(child=>child.tag==='pre');
  const code=pre?.children[0];
  if (code?.tag!=='code' || code.children.some(child=>child.tag!=='span')) return;
  const text=unescape(body(html,code).replace(/<\/?span(?: [^>]+)?>/g,''));
  const caption = figure.children.find(child=>child.tag==='figcaption')?.children[0];
  localLabel ||= caption ? trimTags(body(html,caption)) : '';
  return {html:original(html,pre), signature:fingerprint(text), localLabel, text};
}

function quoteItem(html,node,slug) {
  if (node?.tag!=='blockquote' || node.attrs.id || node.children[0]?.tag!=='p') return;
  const p = node.children[0];
  if (html.slice(node.open,p.start).trim()) return;
  const rawLabel = body(html,p);
  const m = /^\[tab\][ \t]+([^\r\n]+)/.exec(rawLabel) ||
    (slug==='middleware/custom' ? /^<strong>(Decorator（装饰器）|Class（类）)<\/strong>(?=$|\n)/.exec(rawLabel) : null);
  if (!m) return;
  const label = trimTags(m[1]);
  const extra = rawLabel.slice(m[0].length).trimStart();
  return {label, html:(extra?`<p>${extra}</p>\n`:'')+html.slice(p.end,node.close)};
}
const fits = (node,shape) => node && (shape==='code'?isCode(node):shape==='trace'?isTrace(node):node.tag===shape);

export function renderDocumentationTabs(input, slug, {ids=new Set(),copyCodeButton=''}={}) {
  let sequence=0;
  function id() {
    // Keep generated IDs disjoint from headings and any explicit anchors.
    let root;
    do {root='doc-tabs-'+(++sequence);}
    while ([...ids].some(key=>key.startsWith(root+'-')));
    return root;
  }
  let html=input;
  const layouts = codeLayouts[slug] || [];
  if (layouts.length) html = rewrite(html,(children,changes)=>{
    const items=children.map(child=>codeItem(html,child));
    for (let i=0;i<children.length;i++) {
      // Three Deep Agents examples preserve the package labels as separate
      // bold paragraphs. Match both those labels and the exact code pair.
      const stride=items[i] ? 1 : slug==='agents' && items[i+1] ? 2 : 0;
      if (!stride) continue;
      const chosen = j => items[i+(j+1)*stride-1];
      const group=layouts.find(([hashes,labels])=>hashes.every((signature,j)=>
        chosen(j)?.signature===signature &&
        (stride===1 || original(html,children[i+j*stride])===`<p><strong>${E(labels[j])}</strong></p>`)));
      if (!group) continue;
      const [,labels]=group, length=labels.length*stride;
      const family=labels.every(x=>providers.has(providerKey(x))) ? 'provider' :
        labels.every(x=>['pip','uv','venv'].includes(x)) ? 'package' :
        labels.every(x=>['npm','pnpm','yarn','bun'].includes(x)) ? 'package-ts' :
        labels.every(x=>['React','Vue','Svelte','Angular'].includes(x)) ? 'frontend' : '';
      const label={provider:'模型供应商',package:'安装方式','package-ts':'安装方式',frontend:'前端框架'}[family] || '代码示例';
      const run=children.slice(i,i+length);
      if (!adjacent(html,run)) continue;
      const options=labels.map((label,j)=>({...chosen(j),label:/\p{Script=Han}/u.test(chosen(j).localLabel)?chosen(j).localLabel:label,key:family==='provider'?providerKey(label):label}));
      replaceRun(changes,run,optionPanels('code',id(),options,label,family,copyCodeButton));
      i+=length-1;
    }
  });

  const sectionExport = slug?.startsWith('sections/');
  const allowNestedExportTabs = sectionExport || slug?.startsWith('typescript/');
  if (sectionExport) html = rewrite(html,(children,changes)=>{
    // In exported Markdown, adjacent alternative install commands are
    // separate fences named after their package managers. Leave any
    // independent commands and unnamed examples in normal code blocks.
    const items=children.map(child=>codeItem(html,child));
    const installPatterns = new Map([['pip',/^\s*(?:python(?:3)? -m )?pip install\b/u],['uv',/^\s*uv (?:add|pip install)\b/u]]);
    for(let i=0;i<items.length-1;i++) {
      const pair=items.slice(i,i+2);
      if (!pair.every(item=>item && installPatterns.get(item.localLabel)?.test(item.text)) || pair[0].localLabel===pair[1].localLabel) continue;
      const nodes=children.slice(i,i+2);
      if (!adjacent(html,nodes)) continue;
      replaceRun(changes,nodes,optionPanels('code',id(),pair.map(item=>({...item,label:item.localLabel})),'安装方式','package',copyCodeButton));
      i++;
    }
  });

  const renderQuotedTabs = markup => rewrite(markup,(children,changes)=>{
    for (let i=0;i<children.length;i++) {
      const first = quoteItem(markup,children[i],slug);
      if (!first) continue;
      const options=[first];
      let j=i+1, item;
      while ((item=quoteItem(markup,children[j],slug))) {options.push(item);j++;}
      if ((options.length<2 && !allowNestedExportTabs) || !adjacent(markup,children.slice(i,j))) continue;
      const model = options.every(x=>providers.has(providerKey(x.label)));
      if (model) for (const item of options) item.key=providerKey(item.label);
      const label = model ? '模型供应商' : ({
        'deploy':'调用方式', 'multi-agent/index':'多智能体模式', 'multi-agent/router':'路由方式',
        'middleware/custom':'中间件写法',
      })[slug] || '示例选项';
      replaceRun(changes,children.slice(i,j),optionPanels('content',id(),options,label,model?'provider':'',''));
      i=j-1;
    }
  });
  if (html.includes('[tab]') || slug==='middleware/custom') {
    let previous;
    do {
      previous=html;
      html=renderQuotedTabs(html);
      // An outer quoted tab run can overlap a nested one. The next pass
      // works inside the already-generated tab panels.
    } while (allowNestedExportTabs && html!==previous && html.includes('[tab]'));
  }

  for (const [anchor,titles,label,sync] of detailTabLayouts[slug]||[]) html = rewrite(html,(children,changes)=>{
    const headingIndex=anchor===null ? -1 : children.findIndex(n=>n.attrs.id===anchor);
    if (anchor!==null && headingIndex<0) return;
    const level=headingIndex>=0 ? Number(children[headingIndex].tag.slice(1)) : 0;
    for (let i=headingIndex+1;i<children.length;i++) {
      if (isHeading(children[i]) && Number(children[i].tag.slice(1))<=level) break;
      const options=titles.map((_,j)=>detailsItem(html,children[i+j]));
      if (!options.every((item,j)=>item?.label===titles[j]) || !adjacent(html,children.slice(i,i+options.length))) continue;
      if (sync==='provider') for (const item of options) item.key=providerKey(item.label);
      replaceRun(changes,children.slice(i,i+options.length),optionPanels('content',id(),options,label,sync,''));
      break;
    }
  });

  for (const [anchor,tabIds,tail,label,sync] of headingTabLayouts[slug]||[]) html = rewrite(html,(children,changes)=>{
    const parent=children.findIndex(node=>node.attrs.id===anchor);
    if (parent<0 || !isHeading(children[parent])) return;
    const level=Number(children[parent].tag.slice(1));
    let j=parent+1;
    const indices=[];
    for (;j<children.length;j++) {
      const node=children[j];
      if (!isHeading(node)) continue;
      if (Number(node.tag.slice(1))<=level) break;
      if (node.attrs.id===tabIds[indices.length]) indices.push(j);
      if (indices.length===tabIds.length) break;
    }
    if (indices.length!==tabIds.length || !tail.every((shape,i)=>fits(children[j+i+1],shape))) return;
    const end=j+tail.length+1;
    const options=indices.map((start,i)=>{
      const heading=children[start];
      const label=trimTags(body(html,heading).replace(/<a[^>]*class="heading-anchor"[\s\S]+$/,''));
      const htmlSlice = html.slice(heading.start,children[(indices[i+1]??end)-1].end);
      return {label,html:htmlSlice,key:sync==='provider'?providerKey(label):label};
    });
    replaceRun(changes,children.slice(indices[0],end),optionPanels('content',id(),options,label,sync,''));
  });

  return html;
}
