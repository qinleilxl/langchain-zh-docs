import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {guideChoices, typescriptGuideInventory} from '../src/guide-languages.mjs';
import {renderGuideLanguagePicker, renderSidebar, renderTabs} from '../src/navigation.mjs';
import {renderDoc} from '../src/template.mjs';

const inventory = JSON.parse(readFileSync(new URL('../data/inventory.json', import.meta.url), 'utf8'));
const python = {slug:'agents',pairSlug:'agents',guideLanguage:'python',status:'translated'};
const typescript = {slug:'typescript/agents',pairSlug:'agents',guideLanguage:'typescript',status:'translated'};
const pairs = (status = 'translated') => ({python:new Map([['agents',python]]),typescript:new Map([['agents',{...typescript,status}]])});
const docs = new Map([
  ['agents',{toc:[{id:'static-model'},{id:'python-only'}], ids:new Set(['static-model','python-only'])}],
  ['typescript/agents',{toc:[{id:'static-model'},{id:'typescript-only'}], ids:new Set(['static-model','typescript-only'])}],
]);

test('TypeScript follows the pinned LangChain sections, including its correct changelog and Deep Agents paths',()=>{
  const ts = typescriptGuideInventory(inventory);
  assert.equal(ts.pages.length,71);
  const changelog = ts.pages.find(p=>p.pairSlug==='changelog-py');
  assert.equal(changelog.slug,'typescript/changelog-js');
  assert.equal(changelog.source,'https://docs.langchain.com/oss/javascript/langchain/changelog-js');
  assert.equal(changelog.sourceMarkdown,undefined);
  assert.equal(ts.pages.find(p=>p.pairSlug==='retrieval').source,'https://docs.langchain.com/oss/javascript/deepagents/retrieval');
  assert.ok(ts.pages.every(page=>page.slug.startsWith('typescript/') && page.source.includes('/oss/javascript/')));
});

test('the language choices match the topic and allow retaining only anchors available in both articles',()=>{
  const options = guideChoices(python,pairs(),docs);
  assert.deepEqual(options.map(({href,active,anchors})=>[href,active,anchors]),[
    ['/docs/agents/',true,[]],['/docs/typescript/agents/',false,['static-model']],
  ]);
  assert.deepEqual(guideChoices(typescript,pairs(),docs)[0].anchors,['static-model']);
  const picker = renderGuideLanguagePicker(options);
  assert.equal([...picker.matchAll(/aria-current="true"/g)].length,1);
  assert.match(picker,/href="\/docs\/typescript\/agents\/" data-language-anchors="\[&quot;static-model&quot;\]"/);
  assert.match(picker,/>Python<\/span>/);
  assert.match(picker,/>TypeScript<\/span>/);
  assert.doesNotMatch(picker,/English|JavaScript|https:/);
});

test('untranslated TypeScript guides are disabled in the sidebar and switch to a labeled local fallback',()=>{
  const choices = guideChoices(python,pairs('partial'),docs);
  assert.equal(choices[1].href,'/docs/typescript/overview/#translation-coverage');
  assert.equal(choices[1].fallback,true);
  assert.deepEqual(choices[1].anchors,[]);
  assert.match(renderGuideLanguagePicker(choices),/当前页暂无 TypeScript 译文，打开概览/);
  const pending = {...typescript,title:'Agents',titleZh:'智能体',status:'original'};
  const groups = [{items:[{type:'page',page:pending}]}];
  const sidebar = renderSidebar(groups,'typescript/overview',null,'langchain',null,'typescript',choices);
  assert.match(sidebar,/class="guide-untranslated" aria-disabled="true">/);
  assert.doesNotMatch(sidebar,/href="\/docs\/typescript\/agents\/"/);
});

test('the completed TypeScript overview keeps the old coverage link but shows no progress banner',()=>{
  const page = {...typescript,slug:'typescript/overview',pairSlug:'overview',titleZh:'LangChain 概览',
    source:'https://docs.langchain.com/oss/javascript/langchain/overview'};
  const html = renderDoc({page,html:'<p>正文。</p>',toc:[],typescriptCoverage:{translated:71,total:71,pending:0}});
  assert.match(html,/<header class="doc-header" id="translation-coverage">/);
  assert.equal([...html.matchAll(/id="translation-coverage"/g)].length,1);
  assert.doesNotMatch(html,/TypeScript 翻译进度|TypeScript 指南已译|71\s*\/\s*71/);
  assert.match(html,/<span class="translation-label">非官方中文译本<\/span>/);
  assert.match(html,/<div class="prose"><p>正文。<\/p><\/div>/);
  assert.match(html,/<a class="source-link" href="https:\/\/docs\.langchain\.com\/oss\/javascript\/langchain\/overview">查看英文原文/);
  assert.match(html,/href="\/docs\/typescript\/overview\/#translation-coverage"/);
});

test('only the TypeScript overview with pending guides shows a readable coverage notice',()=>{
  const page = {...typescript,slug:'typescript/overview',pairSlug:'overview'};
  const render = page => renderDoc({page,html:'<p>正文。</p>',toc:[],typescriptCoverage:{translated:70,total:71,pending:1}});
  const html = render(page);
  assert.match(html,/<aside class="notice" id="translation-coverage" aria-label="TypeScript 翻译进度"><svg\b[^>]*>[\s\S]*?<\/svg><p>TypeScript 指南已译 <strong>70 \/ 71<\/strong> 篇。目录中标有「待翻译」的页面尚无中文译文。<\/p><\/aside>/);
  assert.equal([...html.matchAll(/id="translation-coverage"/g)].length,1);
  assert.doesNotMatch(render(typescript),/id="translation-coverage"|TypeScript 翻译进度/);
  assert.doesNotMatch(render({...python,slug:'overview',pairSlug:'overview'}),/id="translation-coverage"|TypeScript 翻译进度/);
});

test('both desktop and mobile product tabs keep the TypeScript guide and reference routes',()=>{
  for (const className of ['product-tabs','mobile-product-tabs']) {
    const tabs = renderTabs(className,'langchain','typescript');
    assert.match(tabs,/href="\/docs\/typescript\/overview\/" lang="en" aria-current="true">LangChain/);
    assert.match(tabs,/href="\/reference\/javascript\/" title="Reference">/);
  }
});
