import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { markdownToDocument, readFrontmatter } from '../src/markdown.mjs';
import { referenceCategory, referenceCategoryAnchorIds } from '../src/reference-category.mjs';

const language = {id:'python',label:'Python',home:'/reference/',bySlug:new Map([['langchain',{url:'/reference/python/langchain/'}]])};
const canonical = 'https://reference.langchain.com/python';
const fixtures = [
  ['agents','智能体',[5,5,1],'/docs/agents/',true],
  ['models','模型',[1,1],'/docs/models/',false],
  ['messages','消息',[24,1,4,1],'/docs/messages/',false],
  ['embeddings','嵌入',[1,1],'/docs/retrieval/#building-blocks',true],
];
const groupIds=['section-classes','section-functions','section-types','section-constants'];

async function pageFor(name) {
  const slug='langchain/'+name;
  const [meta,rawBody]=readFrontmatter(await readFile(new URL('../content/reference/'+slug+'.md',import.meta.url),'utf8'));
  const doc=markdownToDocument(rawBody,{slug:'reference/python/'+slug,source:meta.source},new Map());
  return {...meta,kind:'module',slug,rawBody,doc};
}

for (const [name,title,counts,guide,note] of fixtures) {
  test(name+' category renders only its curated Chinese sections and guide link', async ()=>{
    const page=await pageFor(name);
    assert.equal(page.source,canonical+'/langchain/'+name);
    assert.equal(page.status,'translated');
    const category=referenceCategory(page,language);
    assert.equal(category.title,title);
    assert.deepEqual(category.breadcrumbs.map(({label})=>label),['Python','langchain',title]);
    const ids=['section-overview',...groupIds.slice(0,counts.length)];
    assert.deepEqual(referenceCategoryAnchorIds(page,language),ids);
    assert.deepEqual(category.toc.map(x=>x.id),ids);
    assert.deepEqual(category.toc.map(x=>x.count),[undefined,...counts]);
    assert.deepEqual([...category.html.matchAll(/<section id="([^"]+)"/gu)].map(m=>m[1]),ids);
    assert.equal([...category.html.matchAll(/class="ref-category-card"/gu)].length,counts.reduce((a,b)=>a+b,0));
    assert.doesNotMatch(category.html,/StructuredOutputError|<ul>|reference-category -->/u);
    assert.match(category.html,new RegExp('href="'+guide+'"','u'));
    assert.equal(category.html.includes('class="ref-category-notice"'),note);
    assert.match(category.markdown,new RegExp('^# '+title,'u'));
    assert.doesNotMatch(category.markdown,/reference-category -->/u);
    if (name==='messages') {
      assert.match(category.html,/data-kind="constant"[\s\S]*?AnyMessage/u);
      assert.match(category.html,/<code>langchain-core&lt;1\.0\.0<\/code>/u);
      assert.doesNotMatch(category.html,/Section|Constants|Class/u);
    }
  });
}

test('category card links prefer translated members without misdirecting unpublished canonical routes', async ()=>{
  const page=await pageFor('agents');
  const published=canonical+'/langchain/agents/factory/create_agent';
  const local='/reference/python/langchain/agents/factory/create_agent/';
  const missing=canonical+'/langchain/agents/structured_output/ToolStrategy';
  const routes=new Map([[published,local]]);
  const category=referenceCategory(page,language,routes,(source,r)=>r.get(source));
  assert.ok(category.html.includes('href="'+local+'"'));
  assert.ok(category.html.includes('href="'+missing+'"'));
  assert.ok(category.markdown.includes(published));
  assert.ok(!category.markdown.includes(local));
});

test('card layout is opt-in and checks groups, Chinese descriptions and direct API targets', async ()=>{
  const page=await pageFor('models');
  assert.equal(referenceCategory({...page,rawBody:page.rawBody.replace('<!-- reference-category -->','')},language),null);
  assert.equal(referenceCategory({...page,kind:'class'},language),null);
  assert.equal(referenceCategory(page,{...language,id:'javascript'}),null);
  const badName=page.rawBody.replace('[`BaseChatModel`]','[`WrongName`]');
  const badURL=page.rawBody.replace('langchain-core/language_models','langchain-core/../language_models');
  const badGroup=page.rawBody.replace('## 函数','## 错误');
  const badLanguage=page.rawBody.replace('：聊天模型的基类。','：The superclass.');
  for(const rawBody of [badName,badURL,badGroup,badLanguage]) assert.throws(()=>referenceCategoryAnchorIds({...page,rawBody},language),/Invalid API reference category/u);
});
