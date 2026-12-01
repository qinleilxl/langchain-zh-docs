export const normalize = value => String(value||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
export function scorePages(pages, query) {
  const q=normalize(query);
  const terms=q.split(' ').filter(Boolean).slice(0,12);
  if (!terms.length) return [];
  return pages.flatMap(p => {
    const zh=normalize(p.zh), en=normalize(p.en), slug=normalize(p.slug), section=normalize(p.section);
    const headings=(p.headings||[]).map(h=>normalize(h.title));
    const head=headings.join(' '), text=normalize(p.text ?? p.description), code=normalize(p.code);
    if (!terms.every(t=>zh.includes(t)||en.includes(t)||slug.includes(t)||section.includes(t)||head.includes(t)||text.includes(t)||code.includes(t))) return [];
    let score=(zh===q?150:0)+(en===q?135:0)+(slug===q?125:0)+(zh.includes(q)?65:0)+(en.includes(q)?56:0)+(slug.includes(q)?35:0);
    score+=terms.reduce((v,t)=>v+(zh.includes(t)?18:0)+(en.includes(t)?14:0)+(slug.includes(t)?11:0)+(head.includes(t)?8:0)+(text.includes(t)?3:0)+(code.includes(t)?2:0)+(section.includes(t)?1:0),0);
    if (p.status==='translated') score+=2;
    const headline = zh.includes(q)||en.includes(q)||slug.includes(q)? null : (p.headings||[]).find(h=>normalize(h.title).includes(q));
    return [{p,score,headline}];
  }).sort((a,b)=>b.score-a.score||a.p.zh.localeCompare(b.p.zh,'zh-CN'));
}
export function makeSnippet(page, query, max=115) {
  const q=normalize(query);
  const input = [page.description,page.text,page.code].filter(Boolean).find(x=>normalize(x).includes(q))||page.description||page.text||page.code||'';
  const pos=normalize(input).indexOf(q);
  const start=Math.max(0,pos-33);
  return (start>0?'…':'')+input.slice(start,start+max)+(input.length > start+max?'…':'');
}
