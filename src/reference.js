const pythonLangChainNav=document.querySelector('.ref-sidenav[data-python-langchain]');
if (pythonLangChainNav) {
  const groups=[...pythonLangChainNav.querySelectorAll('[data-nav-package]>details')];
  const sidebar=pythonLangChainNav.closest('.ref-sidebar');
  const storageKey='lc-ref-python-package-disclosures';

  // Upstream keeps manually opened groups during link navigation, but uses the
  // active package when a page is loaded directly. Pass the state to exactly
  // one destination to distinguish a sidebar navigation from a direct load.
  function remember(destination) {
    try {
      sessionStorage.setItem(storageKey,JSON.stringify({
        href:destination.href,
        opened:groups.filter(group=>group.open).map(group=>group.parentElement.dataset.navPackage),
        scrollTop:sidebar.scrollTop,
      }));
    } catch {}
  }
  try {
    const previous=JSON.parse(sessionStorage.getItem(storageKey));
    sessionStorage.removeItem(storageKey);
    if (previous?.href===location.href && Array.isArray(previous.opened)) {
      for (const group of groups) {
        if (previous.opened.includes(group.parentElement.dataset.navPackage)) group.open=true;
      }
      if (matchMedia('(min-width:1024px)').matches) {
        sidebar.scrollTop=previous.scrollTop;
        const current=pythonLangChainNav.querySelector('a[aria-current=page]');
        const row=current?.getBoundingClientRect();
        const bounds=sidebar.getBoundingClientRect();
        if (row && (row.top<bounds.top || row.bottom>bounds.bottom)) current.scrollIntoView({block:'nearest'});
      }
    }
  } catch {}

  pythonLangChainNav.addEventListener('click',event=>{
    if (event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const summary=event.target.closest('[data-nav-package]>details>summary');
    const group=summary?.parentElement;
    const link=group?.querySelector('ul a')||event.target.closest('a');
    if (!link || link.target || group?.open) return;
    const destination=new URL(link.href);
    // Leave an untranslated package as a normal expandable group. Never send
    // the reader to an external English page just for toggling a disclosure.
    if (destination.origin!==location.origin || !destination.pathname.startsWith('/reference/python/')) return;
    if (destination.pathname===location.pathname) return;
    if (group) {
      event.preventDefault();
      group.open=true;
    }
    remember(destination);
    if (group) location.assign(destination.href);
  },{capture:true});
}

const javascriptNav=document.querySelector('[data-js-nav-product]');
if (javascriptNav) {
  const {jsNavProduct:product,jsNavActivePackage:pkg,jsNavPath:pagePath,jsNavSrc:src}=javascriptNav.dataset;
  const sidebar=javascriptNav.closest('.ref-sidebar');
  const storageKey='lc-ref-js-sidebar';
  let restore;
  try {
    const previous=JSON.parse(sessionStorage.getItem(storageKey));
    sessionStorage.removeItem(storageKey);
    if (previous?.href===location.href && previous.product===product) restore=previous;
  } catch {}
  const groups=()=>[...javascriptNav.querySelectorAll('[data-js-nav-package]')];
  function restoreNavigation() {
    for (const group of groups()) {
      const active=pkg===group.dataset.jsNavPackage;
      group.toggleAttribute('data-current',active);
      const disclosure=group.querySelector('details');
      if (disclosure) disclosure.open=active||Boolean(restore?.opened?.includes(group.dataset.jsNavPackage));
    }
    const current=[...javascriptNav.querySelectorAll('a[href]')].find(link=>link.getAttribute('href')===pagePath || link.href===location.href);
    current?.setAttribute('aria-current','page');
    if (restore && matchMedia('(min-width:1024px)').matches) {
      sidebar.scrollTop=restore.scrollTop;
      const row=current?.getBoundingClientRect(), bounds=sidebar.getBoundingClientRect();
      if(row && (row.top<bounds.top || row.bottom>bounds.bottom)) {
        sidebar.scrollTop+=row.top<bounds.top?row.top-bounds.top:row.bottom-bounds.bottom;
      }
    }
  }
  javascriptNav.addEventListener('click',event=>{
    if (event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey||event.altKey||event.shiftKey) return;
    const link=event.target.closest('a[href]');
    if (!link || link.target || link.origin!==location.origin || !link.pathname.startsWith('/reference/javascript/') || link.href===location.href) return;
    try {
      sessionStorage.setItem(storageKey,JSON.stringify({href:link.href,product,scrollTop:sidebar.scrollTop,
        opened:groups().filter(group=>group.querySelector('details[open]')).map(group=>group.dataset.jsNavPackage)}));
    } catch {}
  });
  if(src) {
    import(src).then(({default:templates})=>{
      // Templates are static, escaped build output for this exact site version.
      if (!Object.hasOwn(templates,product)) throw new Error('JavaScript navigation product missing');
      javascriptNav.innerHTML=templates[product];
      restoreNavigation();
    }).catch(()=>{
      const fallback=javascriptNav.parentElement.querySelector('.ref-js-nav-fallback');
      if(fallback) fallback.hidden=false;
    });
  } else if(restore) restoreNavigation();
}

for (const directory of document.querySelectorAll('[data-reference-directory]')) {
  const controls=directory.querySelector('.ref-directory-filters');
  const count=directory.querySelector('[data-reference-count]');
  if (!controls || !count) continue;
  const rows=[...directory.querySelectorAll('[data-reference-row]')];
  const buttons=[...controls.querySelectorAll('[data-reference-filter]')];
  for (const button of buttons) button.addEventListener('click',()=>{
    const kind=button.dataset.referenceFilter;
    let visible=0;
    for (const row of rows) {
      const show=!kind||kind===row.dataset.kind;
      row.hidden=!show;
      if (show) visible++;
    }
    for (const item of buttons) item.setAttribute('aria-pressed',String(item===button));
    count.textContent=`${visible} 个条目`;
  });
  controls.hidden=false;
}

for (const picker of document.querySelectorAll('[data-reference-version]')) {
  const note=document.querySelector('[data-reference-version-note]');
  const allowed=new Set([...picker.options].map(option=>option.value));
  function syncVersion() {
    const selection=new URL(location.href).searchParams.get('v');
    const selected=allowed.has(selection)?selection:'';
    picker.value=selected;
    if (!note) return;
    const content=note.dataset.contentVersion;
    const versionMismatch=Boolean(selected && selected!==content);
    note.hidden=!versionMismatch;
    note.textContent=versionMismatch?`已选 v${selected}。本站仍显示已收录的 v${content} 内容，未提供该版本的历史译文。`:'';
  }
  picker.addEventListener('change',()=>{
    const selected=picker.value;
    if(!allowed.has(selected)) return;
    const url=new URL(location.href);
    if(selected) url.searchParams.set('v',selected); else url.searchParams.delete('v');
    if(url.href!==location.href) location.assign(url.href);
  });
  addEventListener('popstate',syncVersion);
  addEventListener('pageshow',syncVersion);
  syncVersion();
}
