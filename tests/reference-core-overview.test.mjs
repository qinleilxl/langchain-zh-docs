import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { loadReference, resolveReferenceURL, writeReference } from '../src/reference.mjs';

test('Core Overview keeps all official index entries in typed cards and retains translated routes and anchors', async t => {
  const fixture = await fs.mkdtemp(path.join(os.tmpdir(),'core-reference-overview-'));
  t.after(()=>fs.rm(fixture,{recursive:true,force:true}));
  const contentDir = path.join(fixture,'content');
  await fs.mkdir(path.join(contentDir,'langchain-core','agents'),{recursive:true});
  await fs.copyFile(new URL('../content/reference/langchain-core.md',import.meta.url),path.join(contentDir,'langchain-core.md'));
  const localSource = 'https://reference.langchain.com/python/langchain-core/agents/AgentAction';
  await fs.writeFile(path.join(contentDir,'langchain-core/agents/AgentAction.md'),`---\nsource: ${localSource}\nstatus: translated\ntitle: AgentAction\nkind: class\ndescriptionZh: 智能体请求执行的动作。\n---\n\n该类保存动作名称、输入参数和相关日志。\n`);
  const reference = await loadReference({contentDir,aliasFile:path.join(fixture,'no-aliases.json'),inventoryFile:path.join(fixture,'no-inventory.json'),legacyFile:path.join(fixture,'no-legacy.json')});
  const staged = path.join(fixture,'dist');
  await writeReference({reference,staged});
  const html = await fs.readFile(path.join(staged,'reference/python/langchain-core/index.html'),'utf8');
  const markdown = await fs.readFile(path.join(staged,'reference/python/langchain-core/page.md'),'utf8');
  const [header] = html.match(/<header class="doc-header ref-doc-head">[\s\S]*?<\/header>/);
  assert.match(header,/<span class="ref-title-icon"><svg\b/);
  assert.match(header,/<h1><bdi>langchain-core<\/bdi><\/h1>/);
  assert.doesNotMatch(header,/doc-description|ref-doc-badges/);
  const sections = [...html.matchAll(/<section class="ref-core-section" data-core-kind="([^\"]+)" aria-labelledby="([^\"]+)">([\s\S]*?)<\/section>/g)];
  assert.deepEqual(sections.map(([,kind,id,body])=>[kind,id,([...body.matchAll(/class="ref-core-card"/g)]).length]),[
    ['overview','section-description',0], ['class','section-classes',329], ['function','section-functions',254],
    ['module','section-modules',171], ['type','section-types',27],
  ]);
  assert.match(sections[0][3],/🦜🍎️ LangChain Core/u);
  assert.match(sections[0][3],/ref-core-badge-version[^>]*><span>v1\.8\.0<\/span>/);
  assert.match(sections[0][3],/ref-core-badge-downloads[^>]+2026-11-15 快照：2\.3G/);
  assert.match(sections[1][3],/href="\/reference\/python\/langchain-core\/agents\/AgentAction\/"[^>]*>[\s\S]*?表示智能体请求执行的一个动作/);
  assert.match(sections[1][3],/href="https:\/\/reference\.langchain\.com\/python\/langchain-core\/agents\/AgentActionMessageLog"/);
  assert.match(sections[3][3],/<code class="ref-core-card-namespace">example_selectors<\/code>/);
  assert.ok(html.indexOf('id="section-types"') < html.indexOf('id="modules"'));
  for (const id of ['section-description','️-langchain-core','quick-install','-what-is-this','resources','section-classes','section-functions','section-modules','section-types','classes','modules']) {
    assert.match(html, new RegExp(`id="${id}"`,'u'));
    assert.equal(resolveReferenceURL('https://reference.langchain.com/python/langchain-core#'+encodeURIComponent(id),reference),'/reference/python/langchain-core/#'+encodeURIComponent(id));
  }
  assert.match(html,/id="zh-reference-entries"/);
  assert.match(markdown,/\[`AgentAction`\]/);
  assert.match(markdown,/uv add langchain-core/);
});
