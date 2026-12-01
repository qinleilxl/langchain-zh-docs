import { normalize, scorePages, makeSnippet } from './search-core.mjs';
import { initializeDocumentationTabs } from './documentation-tabs.js';
import { initializeDocumentationDiagrams } from './documentation-diagrams.js';
const $ = (query, parent=document) => parent.querySelector(query);
const $$ = (query, parent=document) => [...parent.querySelectorAll(query)];
const el = (tag, props={}, content='') => {
  const node=document.createElement(tag);
  for (const [key,value] of Object.entries(props)) node.setAttribute(key,value);
  if (content) node.textContent=content;
  return node;
};
const statusLabel={translated:'中文译文',partial:'部分翻译',guide:'中文导读',original:'英文原文'};
const statusClass = status=>status === 'translated' ? 'translated' : (status==='original'?'original':'partial');
const readJSON = url=>fetch(url,{credentials:'same-origin'}).then(r=>{
  if (!r.ok) throw new Error('HTTP '+r.status);
  return r.json();
});

const slug = document.body.dataset.slug;
const referenceSearch = document.body.dataset.page==='reference';
const guideLanguage = document.body.dataset.guideLanguage;
const searchIndex = referenceSearch ? (document.body.dataset.searchIndex || '/assets/reference-search.json') : guideLanguage === 'typescript' ? '/assets/search-typescript.json' : '/assets/search.json';
const referenceLanguage = document.body.dataset.referenceLanguage || 'python';
const referenceLabel = document.body.dataset.referenceLabel || 'Python';
const navScrollKey = referenceSearch ? 'lc-reference-nav-scroll-'+referenceLanguage : 'lc-nav-scroll-' + (document.body.dataset.product || 'langchain') + (guideLanguage === 'typescript' ? '-typescript' : '');
const nav=$('#site-nav');
const sidebar=$('#site-sidebar');
const mobile=matchMedia('(max-width:1023px)');
const navToggle=$('#nav-toggle');
const overlay=$('#sidebar-overlay');
function setNavOpen(open,restoreFocus=true) {
  const wasOpen = document.body.classList.contains('nav-open');
  document.body.classList.toggle('nav-open',open);
  navToggle.setAttribute('aria-expanded',String(open));
  navToggle.setAttribute('aria-label',(open?'关闭':'打开')+(referenceSearch?'参考导航':'文档导航'));
  overlay.hidden = !open;
  $('.main-layout').inert=open;
  $('.topbar').inert=open;
  if (open) {
    const active=$('a[aria-current=page]',sidebar)||$('summary',sidebar);
    active?.focus({preventScroll:true});
    if (active) {
      const rect=active.getBoundingClientRect();
      if (rect.top < sidebar.getBoundingClientRect().top || rect.bottom > innerHeight) active.scrollIntoView({block:'nearest'});
    }
  } else if (wasOpen && restoreFocus && mobile.matches) navToggle.focus();
}
navToggle.addEventListener('click',()=>setNavOpen(!document.body.classList.contains('nav-open')));
overlay.addEventListener('click',()=>setNavOpen(false));
mobile.addEventListener('change',()=>{if(!mobile.matches) setNavOpen(false,false);});
sidebar.addEventListener('click',event=>{
  if (!event.target.closest('a')) return;
  try { sessionStorage.setItem(navScrollKey,String(sidebar.scrollTop)); } catch {}
  if (mobile.matches) setNavOpen(false,false);
});
if (!mobile.matches) {
  let prior=0;
  try {prior=Number(sessionStorage.getItem(navScrollKey))||0;} catch {}
  if(prior) sidebar.scrollTop=prior;
  const current=$('a[aria-current=page]',nav);
  if (current && (current.getBoundingClientRect().bottom>innerHeight || current.getBoundingClientRect().top<sidebar.getBoundingClientRect().top)) current.scrollIntoView({block:'nearest'});
}

const dropdowns=$$('.dropdown');
for (const item of dropdowns) item.addEventListener('toggle',()=>{
  if(item.open) for(const other of dropdowns) if(other!==item) other.open=false;
});
document.addEventListener('click',e=>{
  for(const item of dropdowns) if(item.open && !item.contains(e.target)) item.open=false;
});
const languagePicker = $('.language-picker');
const referencePicker=languagePicker?.classList.contains('ref-language-picker');
languagePicker?.addEventListener('click', e => {
  const link = e.target.closest('a');
  if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  if (link.getAttribute('aria-current') === 'true') {
    e.preventDefault();
    e.stopPropagation();
    languagePicker.open = false;
    $('summary',languagePicker).focus();
  } else if (link.dataset.languageAnchors && location.hash) {
    try {
      const fragment = decodeURIComponent(location.hash.slice(1));
      if (JSON.parse(link.dataset.languageAnchors).includes(fragment)) {
        e.preventDefault();
        location.assign(link.href + location.hash);
      }
    } catch { /* The base guide link remains valid. */ }
  }
  if (referencePicker) languagePicker.open=false;
});
if (referencePicker) {
  const options=$$('.dropdown-panel a',languagePicker);
  const summary=$('summary',languagePicker);
  languagePicker.addEventListener('keydown',e=>{
    if (e.altKey||e.ctrlKey||e.metaKey||e.shiftKey) return;
    const index=options.indexOf(e.target);
    if (index<0 && e.target!==summary) return;
    const direction=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;
    if (!direction && (!languagePicker.open || !['Home','End'].includes(e.key))) return;
    e.preventDefault();
    if (!languagePicker.open) languagePicker.open=true;
    const next=direction
      ? (index===-1?(direction===1?0:options.length-1):(index+direction+options.length)%options.length)
      : (e.key==='Home'?0:options.length-1);
    options[next]?.focus();
  });
  languagePicker.addEventListener('focusout',e=>{
    if (e.relatedTarget && !languagePicker.contains(e.relatedTarget)) languagePicker.open=false;
  });
}
const themeButtons=$$('[data-theme-pick]');
function setTheme(theme) {
  for (const item of themeButtons) item.setAttribute('aria-pressed', String(item.dataset.themePick===theme));
  document.documentElement.dataset.theme=theme;
}
setTheme(document.documentElement.dataset.theme || 'system');
for (const item of themeButtons) item.addEventListener('click',()=>{
  const theme=item.dataset.themePick;
  setTheme(theme);
  try {localStorage.setItem('lc-theme',theme);} catch {}
  const details=item.closest('details');
  details.open=false;
  $('summary',details).focus();
});
if(!/Mac|iPhone|iPad/.test(navigator.platform || '')) for(const shortcut of $$('[data-search-open] kbd')) shortcut.textContent='Ctrl K';

const catalogGroups=$$('.catalog-section');
const expand=$('#expand-catalog');
function syncCatalog() {
  const all=catalogGroups.length>0 && catalogGroups.every(group=>group.open);
  expand?.setAttribute('aria-expanded',String(all));
  if(expand) expand.textContent=all?'折叠全部':'展开全部';
}
expand?.addEventListener('click',()=>{
  const expandTo=!catalogGroups.every(group=>group.open);
  for (const group of catalogGroups) group.open=expandTo;
  syncCatalog();
});
for (const group of catalogGroups) group.addEventListener('toggle',syncCatalog);
const revealTabPanel=initializeDocumentationTabs();
initializeDocumentationDiagrams();
function revealHash() {
  let id;
  try {id=decodeURIComponent(location.hash.slice(1));} catch {return;}
  if (!id) return;
  let target=document.getElementById(id);
  if(!target) return;
  let root=target, opened=false;
  while(root) {
    if(root.matches('details') && !root.open) {root.open=true;opened=true;}
    root=root.parentElement;
  }
  const activated=revealTabPanel(target);
  if(opened || activated || target.matches('.catalog-section')) target.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',revealHash);
revealHash();

// Keep the shared search UI in one cached asset instead of emitting it on
// every page. Old cached HTML may still contain its own identical dialog.
function mountSearchDialog() {
  const existing = $('#search-dialog');
  if (existing) return existing;
  const template = document.createElement('template');
  template.innerHTML = `<dialog id="search-dialog" class="search-dialog"><form method="dialog" class="search-form"><label for="search-input" class="visually-hidden"></label><svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><use href="/assets/ui-icons.svg#search"/></svg><input id="search-input" autocomplete="off" aria-controls="search-results" type="search"><button type="submit" class="icon-button" aria-label="关闭搜索"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><use href="/assets/ui-icons.svg#close"/></svg></button></form><div id="search-results" class="search-results"></div><footer class="search-footer"><span><kbd>↑</kbd> <kbd>↓</kbd> 选择</span><span><kbd>Enter</kbd> 打开</span><span><kbd>Esc</kbd> 关闭</span></footer></dialog>`;
  const dialog = template.content.firstElementChild;
  dialog.setAttribute('aria-label', referenceSearch ? `搜索 ${referenceLabel} API 参考` : '搜索文档');
  $('label', dialog).textContent = referenceSearch ? '包名、模块或 API 名称' : '关键词';
  $('#search-input', dialog).placeholder = referenceSearch ? `搜索 ${referenceLabel} 包、模块或 API…` : '搜索文档…';
  document.body.insertBefore(dialog, $('#announce'));
  return dialog;
}
const dialog=mountSearchDialog(), input=$('#search-input',dialog), results=$('#search-results',dialog);
const searchForm=$('.search-form',dialog);
const openButtons=$$('[data-search-open]');
let globalIndex, indexRequest, active=-1, hits=[], priorFocus, lastQuery='';
function caption(copy) { results.replaceChildren(el('p',{class:'search-message',role:'status'},copy)); }
function fillHighlight(node, value, query) {
  if (!value) return;
  const q=normalize(query), lower=String(value).toLowerCase();
  if (!q||!lower.includes(q)) {node.textContent=value;return;}
  const i=lower.indexOf(q);
  node.append(document.createTextNode(value.slice(0,i)),el('mark',{},value.slice(i,i+q.length)),document.createTextNode(value.slice(i+q.length)));
}
function choose(index,scroll=true){
  if(!hits.length){active=-1;return;}
  active=(index+hits.length)%hits.length;
  hits.forEach((a,i)=>a.classList.toggle('selected',i===active));
  if(scroll) hits[active].scrollIntoView({block:'nearest'});
}
function renderSearch() {
  const query=input.value.trim();
  lastQuery=query;
  hits=[];active=-1;
  if(!globalIndex){
    caption('正在加载搜索索引…');
    return;
  }
  if(referenceSearch && !globalIndex.length){
    caption(`尚无已收录的 ${referenceLabel} 中文条目。请查看官方英文参考。`);
    return;
  }
  if(!query){
    caption(referenceSearch?`在已收录的 ${referenceLabel} 中文参考中搜索包、模块、API 名称或中文关键词。`:'输入中文关键词、英文术语或 API 名称，例如「工具调用」或 create_agent。');
    return;
  }
  const matches=scorePages(globalIndex,query).slice(0,13);
  if(!matches.length){caption(referenceSearch?'没有找到匹配的中文参考。请尝试 API 名称、较短的关键词，或查阅官方英文参考。':'没有找到匹配的文档。试试较短的关键词或英文 API 名称。');return;}
  const block=document.createDocumentFragment();
  block.append(el('p',{class:'visually-hidden',role:'status'},`显示 ${matches.length} 条搜索结果`));
  for(const {p,headline} of matches){
    const url=p.url+(headline?'#'+encodeURIComponent(headline.id):'');
    const link=el('a',{class:'search-result',href:url});
    const title=el('strong');fillHighlight(title,p.zh,query);
    if (p.en && p.en!==p.zh) {
      const en=el('span',{class:'search-section',lang:'en'});
      fillHighlight(en,p.en,query);
      title.append(en);
    }
    link.append(title,el('span',{class:'status-chip status-'+statusClass(p.status)},referenceSearch ? p.kind : statusLabel[p.status]));
    const text=headline?.title||makeSnippet(p,query);
    if (text) {const snippet=el('p');fillHighlight(snippet,text,query);link.append(snippet);}
    link.addEventListener('pointerenter',()=>{const i=hits.indexOf(link); if(i>=0) choose(i,false);});
    link.addEventListener('click',()=>dialog.close());
    block.append(link);
    hits.push(link);
  }
  results.replaceChildren(block);
  choose(0,false);
  results.scrollTop=0;
}
function openSearch() {
  if (dialog.open) return;
  if (document.body.classList.contains('nav-open')) setNavOpen(false,false);
  priorFocus=document.activeElement;
  const openMenu=priorFocus?.closest('.dropdown');
  if(openMenu) {priorFocus=$('summary',openMenu);openMenu.open=false;}
  dialog.showModal();
  input.focus();
  renderSearch();
  if (!globalIndex) {
    indexRequest ||= readJSON(searchIndex).then(index=>{globalIndex=index; if(dialog.open)renderSearch();}).catch(()=>{
      indexRequest=null;
      if (dialog.open) caption(referenceSearch?'暂时无法加载搜索。请重试，或从参考目录浏览。':'暂时无法加载搜索。请重试，或从文档目录查找。');
    });
  }
}
for(const button of openButtons) button.addEventListener('click',openSearch);
dialog.addEventListener('click',e=>{if(e.target===dialog && !e.target.closest('.search-form')) {
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
}});
dialog.addEventListener('close',()=>{if(priorFocus instanceof HTMLElement && priorFocus.isConnected)priorFocus.focus();});
searchForm.addEventListener('submit',e=>{
  if (e.submitter?.matches('button')) return;
  e.preventDefault();
  if(active>=0)hits[active]?.click();
});
input.addEventListener('input',()=>{if(input.value.trim()!==lastQuery)renderSearch();});
document.addEventListener('keydown',e=>{
  if(e.defaultPrevented) return;
  const typing=e.target instanceof HTMLElement && (['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)||e.target.isContentEditable);
  if (((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k') || (e.key==='/'&&!typing&&!e.altKey&&!e.ctrlKey&&!e.metaKey)) {
    e.preventDefault();openSearch();return;
  }
  if (dialog.open && e.key==='Escape') { e.preventDefault(); dialog.close(); return; }
  if (dialog.open && (e.target===input||e.target.closest('.search-result'))) {
    if (e.key==='ArrowDown'||e.key==='ArrowUp') {e.preventDefault();choose(active+(e.key==='ArrowDown'?1:-1));input.focus({preventScroll:true});}
    if (e.key==='Enter' && e.target===input && !e.isComposing) {e.preventDefault();if(active>=0)hits[active]?.click();}
  }
  if (!dialog.open && e.key==='Escape') {
    const open=dropdowns.find(item=>item.open);
    if(open) {open.open=false;$('summary',open).focus();return;}
  }
  if (!dialog.open && document.body.classList.contains('nav-open')) {
    if (e.key==='Escape') {setNavOpen(false);return;}
    if (e.key==='Tab') {
      const buttons=[navToggle,...$$('a,summary,button',sidebar).filter(item=>item.getClientRects().length>0)];
      const pos=buttons.indexOf(document.activeElement);
      if(pos<0 || (!e.shiftKey&&pos===buttons.length-1)||(e.shiftKey&&pos===0)){
        e.preventDefault();(e.shiftKey?buttons.at(-1):buttons[0])?.focus();
      }
    }
  }
});

async function copyText(value) {
  if(navigator.clipboard?.writeText) {
    try {await navigator.clipboard.writeText(value);return true;} catch {}
  }
  const field=el('textarea',{readonly:'','aria-hidden':'true'});
  field.value=value;
  field.style.position='fixed';field.style.opacity='0';field.style.pointerEvents='none';
  const active=document.activeElement;
  document.body.append(field);
  field.select();
  let done=false;
  try {done=document.execCommand('copy');} catch {}
  field.remove();active?.focus({preventScroll:true});
  return done;
}
const copyTimers=new WeakMap();
document.addEventListener('click',async e=>{
  const button=e.target.closest('[data-copy-code],[data-copy-page]');
  if (!button) return;
  let text;
  if (button.dataset.copyPage) {
    try {
      const response=await fetch(button.dataset.copyPage,{credentials:'same-origin'});
      if(response.ok) text=await response.text();
    } catch {}
  } else {
    const figure=button.closest('figure');
    text=(figure.querySelector(':scope > [role=tabpanel]:not([hidden]) pre code')||figure.querySelector('pre code'))?.textContent;
  }
  const ok=typeof text==='string' && await copyText(text);
  const message=ok?'已复制':'复制未成功';
  const defaultLabel=button.dataset.copyPage?'复制页面':'复制代码';
  const label=$('span',button);
  $('#announce').textContent=ok?'已复制到剪贴板。':'复制未成功，请手动选择文本。';
  if(label) label.textContent=message;
  button.setAttribute('aria-label',message);
  button.dataset.copyState=ok?'ok':'failed';
  clearTimeout(copyTimers.get(button));
  copyTimers.set(button,setTimeout(()=>{
    if(label) label.textContent=button.dataset.copyPage?defaultLabel:'复制';
    button.setAttribute('aria-label',defaultLabel);
    delete button.dataset.copyState;
  },1600));
});

const tocLinks=$$('.page-toc a,.mobile-toc a');
const heads=referenceSearch
  ? [...new Set(tocLinks.map(a=>{
      try {return document.getElementById(decodeURIComponent(a.hash.slice(1)));} catch {return null;}
    }).filter(Boolean))]
  : $$('.prose :is(h2,h3,h4)[id]');
if(heads.length && tocLinks.length){
  let waiting=false;
  function highlightHeading(){
    waiting=false;
    let current=null;
    const top=($('.header')?.offsetHeight || 96)+34;
    for(const heading of heads){
      if(heading.getClientRects().length && heading.getBoundingClientRect().top<=top)current=heading.id;
    }
    for(const a of tocLinks){
      const selected=current && a.hash==='#'+encodeURIComponent(current);
      if(selected) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
    }
  }
  const schedule=()=>{if(!waiting){waiting=true;requestAnimationFrame(highlightHeading);}};
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('hashchange',schedule);
  for(const a of $$('.mobile-toc a')) a.addEventListener('click',()=>{a.closest('.mobile-toc').open=false;});
  schedule();
}
