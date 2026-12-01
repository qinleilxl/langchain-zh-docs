import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { canonicalPath } from '../src/markdown.mjs';
import { SECTION_HUBS, loadSectionHubs } from '../src/section-hubs.mjs';
import { hrefPage } from '../src/template.mjs';

test('each translated section entry provides real, internally connected Chinese documentation', async () => {
  const inventory = JSON.parse(await readFile(new URL('../data/inventory.json', import.meta.url)));
  const sourceMap = new Map(inventory.pages.map(page => [canonicalPath(new URL(page.source).pathname), page]));
  sourceMap.set('/oss/python/reference/overview', {route:'/reference/'});
  const hubs = await loadSectionHubs({sourceMap});
  assert.deepEqual(hubs.map(({page}) => page.product), [
    'overview', 'managed-deep-agents', 'deep-agents', 'langgraph',
    'openwiki', 'integrations', 'learn', 'contribute',
  ]);

  const existingRoutes = new Set(['/reference/', ...inventory.pages.map(hrefPage), ...SECTION_HUBS.map(hub => hub.route)]);
  for (const {page, doc} of hubs) {
    assert.equal(hrefPage(page), '/sections/' + page.product + '/');
    assert.equal(new URL(page.source).hostname, 'docs.langchain.com');
    assert.equal(page.status, 'guide');
    assert.ok((doc.text.match(/\p{Script=Han}/gu)?.length ?? 0) >= 200, page.product);
    assert.ok(doc.toc.length >= 3, page.product);
    assert.ok(doc.toc.every(({id}) => doc.ids.has(id)), page.product);
    const localLinks = [...doc.html.matchAll(/<a\b[^>]* href="(\/[^"]+)"/g)].map(([, href]) => href.split(/[?#]/, 1)[0]);
    assert.ok(localLinks.length > 0, page.product);
    for (const route of localLinks) assert.ok(existingRoutes.has(route), page.product + ' -> ' + route);
  }

  const overview = hubs.find(({page}) => page.product === 'overview');
  for (const route of ['/docs/overview/', '/reference/', ...SECTION_HUBS.slice(1).map(hub => hub.route)]) {
    assert.ok(overview.doc.html.includes('href="' + route + '"'), route);
  }

  const deepAgents = hubs.find(({page}) => page.product === 'deep-agents');
  assert.ok(deepAgents.doc.ids.has('self-host-with-the-sdk'));
  assert.ok(deepAgents.doc.ids.has('virtual-filesystem-access'));
});
