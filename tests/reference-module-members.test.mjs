import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { markdownToDocument, readFrontmatter } from '../src/markdown.mjs';
import { referenceModuleMembers, renderReferenceModuleCards, renderReferenceModuleContents } from '../src/reference-module-members.mjs';

const slug='langchain-core/messages';
const [meta,source]=readFrontmatter(fs.readFileSync(new URL(`../content/reference/${slug}.md`,import.meta.url),'utf8'));
const publishedSlug=slug+'/ai/AIMessage';
const publishedSource='https://reference.langchain.com/python/'+publishedSlug;
const local='/reference/python/'+publishedSlug+'/';
const language={id:'python',bySlug:new Map([[publishedSlug,{description:'表示 `AIMessage`，也保留 < 和 &。'}]])};
const resolve=source=>source===publishedSource?local:null;
function renderInput(rawBody=source){
  const page={slug,kind:'module',rawBody,source:meta.source};
  return {...page,doc:markdownToDocument(rawBody,page,new Map())};
}

test('the full Python Messages member rail mirrors the official card order and exact anchors',()=>{
  const page=renderInput();
  const {groups,intro}=referenceModuleMembers(page,language,resolve);
  assert.deepEqual(groups.map(g=>[g.id,g.letter,g.rows.length,g.rows[0].name,g.rows.at(-1).name]),[
    ['properties','A',3,'LC_AUTO_PREFIX','AnyMessage'],
    ['functions','F',18,'import_attr','trim_messages'],
    ['classes','C',36,'AIMessage','ToolMessageChunk'],
    ['type-aliases','T',4,'Annotation','MessageLikeRepresentation'],
    ['modules','M',12,'base','block_translators'],
  ]);
  assert.match(intro,/<strong>消息<\/strong>是用于提示词和聊天对话的对象。/);
  assert.equal(groups[0].rows[0].type,'str');
  const contents=renderReferenceModuleContents(groups);
  assert.equal((contents.match(/<details open /g)||[]).length,5);
  const cardAnchors=[...renderReferenceModuleCards(groups).matchAll(/class="ref-members-card" id="(member-[^"]+)"/g)].map(m=>m[1]);
  const railAnchors=[...contents.matchAll(/href="#(member-[^"]+)"/g)].map(m=>m[1]);
  assert.equal(cardAnchors.length,73);
  assert.equal(new Set(cardAnchors).size,73);
  assert.deepEqual(railAnchors,cardAnchors);
  assert.ok(cardAnchors.every(anchor=>page.doc.ids.has(anchor)));
});

test('the Messages view preserves local and fallback links, escapes text, and does not discard unexpected content',()=>{
  const page=renderInput();
  const cards=renderReferenceModuleCards(referenceModuleMembers(page,language,resolve).groups);
  assert.match(cards,/id="member-AIMessage-0" href="\/reference\/python\/langchain-core\/messages\/ai\/AIMessage\/"/);
  assert.match(cards,/id="member-LC_AUTO_PREFIX-0" href="https:\/\/reference\.langchain\.com\/python\/langchain-core\/utils\/utils\/LC_AUTO_PREFIX"/);
  assert.match(cards,/表示 <code>AIMessage<\/code>，也保留 &lt; 和 &amp;。/);
  assert.equal(referenceModuleMembers(page,{...language,id:'javascript'},resolve),null);
  assert.equal(referenceModuleMembers(renderInput(source+'\n\n## 新增说明\n\n不应丢失。'),language,resolve),null);
  assert.equal(referenceModuleMembers(renderInput(source.replace('member-AIMessage-0','member-AIMessage-9')),language,resolve),null);
});
