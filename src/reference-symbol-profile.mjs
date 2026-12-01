// UI metadata from the rendered Python before_agent reference, verified
// 2026-11-14. The listed versions are upstream history, not local snapshots.
const slug='langchain/agents/middleware/types/before_agent';
const root='https://reference.langchain.com/python/';
const beforeAgent=Object.freeze({
  source:root+slug,
  latest:'1.5.0',
  versions:Object.freeze([
    {version:'1.5.0',date:'2026-11-12'},
    {version:'1.4.10',date:'2026-11-11'},
    {version:'1.4.9',date:'2026-11-05'},
    {version:'1.4.8',date:'2026-11-03'},
    {version:'1.4.7',date:'2026-10-22'},
    {version:'1.0.0',date:'2025-10-18'},
  ].map(Object.freeze)),
  signatureLinks:Object.freeze({
    StateT:{url:root+'langchain/agents/middleware/types/StateT'},
    ContextT:{url:root+'langgraph/typing/ContextT',after:1},
    AgentMiddleware:{url:root+'langchain/agents/middleware/types/AgentMiddleware'},
    BaseTool:{url:root+'langchain-core/tools/base/BaseTool'},
    JumpTo:{url:root+'langchain/agents/middleware/types/JumpTo'},
    list:{url:'https://docs.python.org/3/library/stdtypes.html#list'},
    str:{url:'https://docs.python.org/3/library/stdtypes.html#str'},
    Callable:{url:'https://docs.python.org/3/library/typing.html#typing.Callable'},
  }),
  omitExamples:true,
});

export function referenceSymbolProfile(page) {
  return page.language==='python' && page.slug===slug && page.source===beforeAgent.source &&
    page.version?.replace(/^v/i,'')===beforeAgent.latest ? beforeAgent : null;
}

// Link only text runs in the already escaped signature. Never change text
// bytes, Shiki spans, or any figure other than the leading signature.
export function linkReferenceSignature(figure,profile,resolve,escape) {
  if(!profile) return figure;
  const seen=new Map();
  return figure.replace(/(<code(?:\s[^>]*)?>)([\s\S]*?)(<\/code>)/,(_,open,markup,close)=>{
    const tokens=markup.split(/(<[^>]+>)/g).map((part,i)=>i%2?part:part.replace(/\b[A-Za-z_][A-Za-z0-9_]*\b/g,name=>{
      const target=Object.hasOwn(profile.signatureLinks,name)?profile.signatureLinks[name]:null;
      if(!target) return name;
      const count=(seen.get(name)||0)+1;
      seen.set(name,count);
      if(count<=(target.after||0)) return name;
      const local=resolve(target.url);
      return `<a class="ref-signature-type" href="${escape(local||target.url)}"${local?'':' title="外部文档"'}>${name}</a>`;
    }));
    return open+tokens.join('')+close;
  });
}
