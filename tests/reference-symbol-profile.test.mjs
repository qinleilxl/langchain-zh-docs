import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import {loadReference,resolveReferenceURL,writeReference} from '../src/reference.mjs';

const slug='langchain/agents/middleware/types/before_agent';
const alternate='langchain/agents/middleware/types/after_agent';
const local='/reference/python/'+slug+'/';
const upstream='https://reference.langchain.com/python/';
const decodeMarkup=value=>value.replace(/<[^>]*>/g,'').replace(/&(?:amp|lt|gt|quot|#39);/g,t=>({
  '&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'",
})[t]);
async function renderFixture(t){
  const folder=await fs.mkdtemp(path.join(os.tmpdir(),'ref-symbol-profile-'));
  t.after(()=>fs.rm(folder,{recursive:true,force:true}));
  const contentDir=path.join(folder,'content');
  for(const name of [slug,alternate,'langchain-core/tools/base/BaseTool']){
    const destination=path.join(contentDir,name+'.md');
    await fs.mkdir(path.dirname(destination),{recursive:true});
    await fs.copyFile(new URL('../content/reference/'+name+'.md',import.meta.url),destination);
  }
  const legacyFile=fileURLToPath(new URL('../data/reference-legacy-python.json',import.meta.url));
  const reference=await loadReference({here:folder,contentDir,legacyFile});
  const staged=path.join(folder,'dist');
  await writeReference({reference,staged});
  return {reference,read:(file)=>fs.readFile(path.join(staged,file),'utf8')};
}

test('verified before_agent signature links leave Shiki code and copied bytes unchanged',async t=>{
  const {reference,read}=await renderFixture(t);
  const html=await read(local+'index.html');
  const signature=html.match(/<section class="ref-signature" id="signature"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  const code=signature.match(/<code(?:\s[^>]*)?>([\s\S]*?)<\/code>/)[1];
  const original=reference.bySlug.get(slug).doc.html.match(/<pre [^>]*><code(?:\s[^>]*)?>([\s\S]*?)<\/code>/)[1];
  assert.equal(decodeMarkup(code),decodeMarkup(original));
  assert.match(signature,/data-copy-code/);
  const links=[...code.matchAll(/<a class="ref-signature-type" href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(([,url,name])=>[name,url]);
  assert.deepEqual(links.map(([name])=>name),[
    'StateT','StateT','list','BaseTool','list','JumpTo','str','Callable','StateT','ContextT',
    'AgentMiddleware','StateT','ContextT','AgentMiddleware','StateT','ContextT',
  ]);
  const dest=Object.fromEntries(links);
  assert.deepEqual(dest,{
    StateT:upstream+'langchain/agents/middleware/types/StateT',
    list:'https://docs.python.org/3/library/stdtypes.html#list',
    BaseTool:'/reference/python/langchain-core/tools/base/BaseTool/',
    JumpTo:upstream+'langchain/agents/middleware/types/JumpTo',
    str:'https://docs.python.org/3/library/stdtypes.html#str',
    Callable:'https://docs.python.org/3/library/typing.html#typing.Callable',
    ContextT:upstream+'langgraph/typing/ContextT',
    AgentMiddleware:upstream+'langchain/agents/middleware/types/AgentMiddleware',
  });
  assert.doesNotMatch(code.match(/[\s\S]*?func[\s\S]*?state_schema/)[0],/>ContextT<\/a>/);
});

test('only profiled symbol shows verified version metadata and uses a preserved examples fragment',async t=>{
  const {reference,read}=await renderFixture(t);
  const html=await read(local+'index.html');
  const picker=html.match(/<select[^>]*data-reference-version>([\s\S]*?)<\/select>/)[1];
  assert.deepEqual([...picker.matchAll(/<option value="([^"]*)"/g)].map(m=>m[1]),
    ['','1.5.0','1.4.10','1.4.9','1.4.8','1.4.7','1.0.0']);
  const timeline=html.match(/<details class="ref-version-history">([\s\S]*?)<\/details>/)[1];
  assert.deepEqual([...timeline.matchAll(/<time datetime="([^"]*)"/g)].map(m=>m[1]),
    ['2026-11-12','2026-11-11','2026-11-05','2026-11-03','2026-10-22','2025-10-18']);
  assert.doesNotMatch(timeline,/<a|<button/);
  assert.equal((html.match(/<pre\b/g)||[]).length,1);
  assert.match(html,/<aside id="examples" class="ref-markdown-examples">/);
  assert.doesNotMatch(html,/<h2 id="examples">/);
  assert.equal(resolveReferenceURL(upstream+slug+'#examples',reference),local+'#examples');
  const markdown=await read(local+'page.md');
  assert.match(markdown,/## 示例 \{#examples\}/);
  const other=await read('/reference/python/'+alternate+'/index.html');
  assert.doesNotMatch(other,/data-reference-version|class="ref-version-history"|class="ref-signature-type"/);
});

test('version picker reload and Back reflect the URL without misrepresenting the content',async()=>{
  const code=await fs.readFile(new URL('../src/reference.js',import.meta.url),'utf8');
  const note={dataset:{contentVersion:'1.5.0'}};
  const picker={options:['','1.5.0','1.4.10','1.4.9','1.4.8','1.4.7','1.0.0'].map(value=>({value})),events:{},
    addEventListener(event,handler){this.events[event]=handler;}};
  const current={href:'https://mirror.example'+local,assign(url){this.href=url;}};
  const events={};
  vm.runInNewContext(code,{URL,location:current,addEventListener(event,handler){events[event]=handler;},document:{
    querySelectorAll(sel){return sel==='[data-reference-version]'?[picker]:[];},
    querySelector(sel){return sel==='[data-reference-version-note]'?note:null;},
  }});
  assert.equal(picker.value,'');
  assert.equal(note.hidden,true);
  picker.value='1.4.10';
  picker.events.change();
  assert.equal(current.href,'https://mirror.example'+local+'?v=1.4.10');
  events.pageshow();
  assert.equal(picker.value,'1.4.10');
  assert.equal(note.hidden,false);
  assert.match(note.textContent,/已选 v1\.4\.10.*仍显示已收录的 v1\.5\.0/);
  current.href='https://mirror.example'+local;
  events.popstate();
  assert.equal(picker.value,'');
  assert.equal(note.hidden,true);
  current.href+='?v=invalid';
  events.pageshow();
  assert.equal(picker.value,'');
  assert.equal(note.hidden,true);
});
