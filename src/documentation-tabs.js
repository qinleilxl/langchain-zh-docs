const aliases = new Map([['google','google gemini'],['google genai','google gemini'],['claude (anthropic)','anthropic']]);
const provider = label => aliases.get(label.toLowerCase()) || label.toLowerCase();
const preferenceKey = family => family==='provider' ? 'lc-provider' : 'lc-tab-'+family;

export function initializeDocumentationTabs(root=document) {
  const groups = [];
  const panels = new Map();
  for (const group of root.querySelectorAll('[data-documentation-tabs], figure.code-group')) {
    const bar = group.querySelector(':scope > [role=tablist], :scope > .code-group-header > [role=tablist]');
    if (!bar) continue;
    const family=group.dataset.tabSync || (group.querySelector('[data-tab-provider]')?'provider':'');
    const options=[...bar.children].filter(tab=>tab.matches('[role=tab]')).map(tab=>{
      const panel=tab.ownerDocument.getElementById(tab.getAttribute('aria-controls'));
      const raw=tab.dataset.tabKey ?? tab.dataset.tabProvider ?? tab.textContent.trim();
      return {tab,panel,key:family==='provider'?provider(raw):raw};
    }).filter(x=>x.panel?.parentElement===group);
    if (!options.length) continue;
    const groupRecord={group,options,family};
    for (const option of options) panels.set(option.panel,{record:groupRecord,option});
    groups.push(groupRecord);
  }

  function select(record, choice, focus=false) {
    const changed=choice.panel.hidden;
    for (const option of record.options) {
      const active=option===choice;
      option.tab.setAttribute('aria-selected',String(active));
      option.tab.tabIndex=active?0:-1;
      option.panel.hidden=!active;
    }
    if (focus) {
      choice.tab.focus({preventScroll:true});
      choice.tab.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    return changed;
  }

  for (const record of groups) {
    const {group, options,family}=record;
    const toggle=(choice,focus)=>{
      select(record,choice,focus);
      if (!family) return;
      for (const other of groups) {
        if (other===record || other.family!==family) continue;
        const match=other.options.find(x=>x.key===choice.key);
        if (match) select(other,match);
      }
      try { localStorage.setItem(preferenceKey(family),choice.key); } catch {}
    };
    let saved;
    if (family) try { saved=localStorage.getItem(preferenceKey(family)); } catch {}
    const preferred=family==='provider' && saved ? provider(saved) : saved;
    select(record, options.find(x=>x.key===preferred) || options.find(x=>x.tab.getAttribute('aria-selected')==='true') || options[0]);
    group.dataset.tabsReady='';
    for (const [index,choice] of options.entries()) {
      choice.tab.addEventListener('click',()=>toggle(choice,false));
      choice.tab.addEventListener('keydown',event=>{
        const jump={ArrowLeft:(index+options.length-1)%options.length,ArrowRight:(index+1)%options.length,Home:0,End:options.length-1};
        if (!Object.hasOwn(jump,event.key)) return;
        event.preventDefault();
        toggle(options[jump[event.key]],true);
      });
    }
  }

  // A fragment can point into nested panels. Reveal just the required path,
  // without changing stored selection or moving focus from the clicked link.
  return target=>{
    let opened=false;
    for (let element=target;element;element=element.parentElement) {
      const match=panels.get(element);
      if (match) opened=select(match.record,match.option)||opened;
    }
    return opened;
  };
}
