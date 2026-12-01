import test from 'node:test';
import assert from 'node:assert/strict';
import { iconSpriteFile } from '../src/icon-sprite.mjs';
import { icons, iconSprite } from '../src/template.mjs';

test('shared UI glyphs use one local sprite and retain static outer SVG semantics', () => {
  const groups = new Map([...iconSprite.matchAll(/<g id="([^"]+)">([^]*?)<\/g>/g)]
    .map(([,name,shapes]) => [name,shapes]));
  assert.equal(groups.size, Object.keys(icons).length);
  assert.match(iconSprite, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"><defs>/);
  assert.doesNotMatch(iconSprite, /<script|\bhref=|<foreignObject/i);
  for (const [name, markup] of Object.entries(icons)) {
    assert.ok(markup.endsWith(`<use href="/${iconSpriteFile}#${name}"/></svg>`));
    assert.match(markup, name==='ref-javascript' ? /viewBox="0 0 16 16"[^>]*>/ : /viewBox="0 0 (24 24|32 32)"[^>]*>/);
    assert.match(markup, /aria-hidden="true"/);
    assert.match(groups.get(name), /<(path|rect|circle) /);
  }
  assert.match(icons.chevron, /class="chevron" width="12" height="12"/);
  assert.match(groups.get('chevron'), /stroke="currentColor"/);
  assert.match(groups.get('ref-javascript'), /fill="var\(--paper\)"/);
});
