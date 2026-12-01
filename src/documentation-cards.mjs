import { escapeHTML as E, icons } from './template.mjs';

import { tablerCardGlyphs, markdownGlyph } from './documentation-card-glyphs.mjs';

function svg(icon) {
  if (tablerCardGlyphs.has(icon)) return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${tablerCardGlyphs.get(icon)}</svg>`;
  if (icon === 'markdown') return markdownGlyph;
  return '';
}

const unescapeAttribute = value => value.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&');
function attributes(raw, allowed) {
  const out = Object.create(null);
  const attr = /[ \t]+(?:([a-z]+)=(?:"([^"\r\n]*)"|'([^'\r\n]*)')|([a-z]+)(?=[ \t]|$))/gy;
  let end = 0;
  for (const match of raw.matchAll(attr)) {
    const [, name, quoted, single, flag] = match;
    const key = name || flag;
    if (!Object.hasOwn(allowed,key) || allowed[key] !== (flag ? 'flag' : 'string') || Object.hasOwn(out,key)) return null;
    out[key] = flag ? true : unescapeAttribute(quoted ?? single);
    end = match.index + match[0].length;
  }
  if (raw.slice(end).trim() || !out.title?.trim()) return null;
  return out;
}

const cardAttrs = {title:'string',icon:'string',href:'string',cta:'string',anchor:'string',arrow:'flag',horizontal:'flag',rich:'flag'};
const attrInTag = String.raw`((?:[^"'<>\r\n]|"[^"\r\n]*"|'[^'\r\n]*')*)`;
const cardMatch = new RegExp('^<Card(?=[ \\t])'+attrInTag+'>([\\s\\S]*?)<\\/Card>(?=[ \\t]*(?:\\n|$))');
const stepMatch = new RegExp('^[ \\t]*<Step(?=[ \\t])'+attrInTag+'>[ \\t]*$');

function readCard(src) {
  const m = cardMatch.exec(src);
  if (!m) return null;
  const card = attributes(m[1],cardAttrs);
  if (!card) return null;
  return {raw:m[0], ...card, body:m[2].trim()};
}

function tokenizeCard(card,lexer) {
  if (card.rich) {
    card.titleTokens = lexer.inline(card.title,[]);
    card.bodyTokens = card.body ? card.body.split(/\n\s*\n/).map(p=>lexer.inline(p,[])) : [];
  }
  return card;
}

const chevron = '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>';
function renderCard(card, parser, resolveURL) {
  const {title, cta, body} = card;
  const url = card.href && resolveURL(card.href);
  const href = url ? ` href="${E(url)}"` : '';
  const titleHTML = card.rich ? parser.parseInline(card.titleTokens) : E(title);
  const bodyHTML = card.rich ? card.bodyTokens.map(p=>`<span>${parser.parseInline(p)}</span>`).join('') : E(body);
  // If the description already has links, keep both destinations accessible.
  // Nested HTML links would close the outer card link early in the browser.
  const cardAnchor = /^[\p{L}\p{N}\p{M}_-]+$/u.test(card.anchor ?? '') ? card.anchor : '';
  const titleLink = url && (cardAnchor || /<a[\s>]/i.test(titleHTML+bodyHTML));
  const tag = url && !titleLink ? 'a' : 'div';
  const arrow = url && card.arrow ? `<span class="doc-card-arrow">${icons.external}</span>` : '';
  const icon = svg(card.icon);
  const layout = card.horizontal ? ' doc-card--horizontal' : '';
  const linkedTitle = titleLink ? `<a class="doc-card-primary"${href}>${titleHTML}</a>` : titleHTML;
  const header = cardAnchor
    ? `<h3 id="${E(cardAnchor)}" class="doc-card-title">${linkedTitle}<a href="#${encodeURIComponent(cardAnchor)}" class="heading-anchor" aria-label="${E('链接到：'+title)}">${icons.hash}</a></h3>`
    : `<strong class="doc-card-title">${linkedTitle}</strong>`;
  const description = bodyHTML ? `<span class="doc-card-description">${bodyHTML}</span>` : '';
  const action = url && cta ? `<span class="doc-card-cta" aria-hidden="true">${E(cta)}${chevron}</span>` : '';
  const copy = card.horizontal ? `<span class="doc-card-text">${header}${description}${action}</span>` : header+description+action;
  return `<${tag} class="doc-card${layout}"${tag==='a' ? href : ''}>${arrow}${icon ? `<span class="doc-card-icon">${icon}</span>` : ''}${copy}</${tag}>`;
}

function readSteps(src) {
  if (!src.startsWith('<Steps>\n')) return;
  const lines = src.split('\n');
  const steps = [];
  let step, fence = '';
  for (let i=1; i<lines.length; i++) {
    const line = lines[i];
    if (!step) {
      if (!line.trim()) continue;
      if (line === '</Steps>' && steps.length) return {raw:lines.slice(0,i+1).join('\n')+'\n'.repeat(i<lines.length-1 ? 1 : 0), steps};
      const m = stepMatch.exec(line);
      const attrs = m && attributes(m[1],{title:'string'});
      if (!attrs) return;
      step = {title:attrs.title,from:i+1};
      continue;
    }
    const mark = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (fence) {
      if (mark?.[0] === fence[0] && mark.length >= fence.length && /^ {0,3}(?:`+|~+)[ \t]*$/.test(line)) fence = '';
    } else if (mark) {
      fence = mark;
    } else if (/^[ \t]*<\/Step>[ \t]*$/.test(line)) {
      steps.push({title:step.title,body:lines.slice(step.from,i).join('\n').trim()});
      step = null;
    }
  }
}

// Static, validated counterparts to the upstream Mintlify components.
export function documentationCardGroups(resolveURL, registerAnchor = () => {}) {
  const type = 'documentationCardGroup';
  return {
    name:type,
    level:'block',
    childTokens:['tokens'],
    start(src) {
      const index = /(?:^|\n)(?=<(?:Card[ \t]|CardGroup[ \t]|Steps>))/.exec(src)?.index;
      return index === undefined ? undefined : src[index] === '\n' ? index+1 : index;
    },
    tokenizer(src) {
      if (src.startsWith('<Steps>\n')) {
        const steps = readSteps(src);
        if (!steps) return;
        const top = this.lexer.state.top;
        for (const s of steps.steps) {
          this.lexer.state.top = true;
          s.tokens = this.lexer.blockTokens(s.body,[]);
        }
        this.lexer.state.top = top;
        return {type,...steps,tokens:steps.steps.flatMap(s=>s.tokens)};
      }
      if (src.startsWith('<CardGroup ')) {
        const group = /^<CardGroup[ \t]+cols=\{([1-4])\}[ \t]*>\n([\s\S]*?)\n[ \t]*<\/CardGroup>[ \t]*(?:\n|$)/.exec(src);
        if (!group) return;
        const cards = [];
        let remaining = group[2].trim();
        while (remaining) {
          const card = readCard(remaining);
          if (!card) return;
          cards.push(card);
          remaining = remaining.slice(card.raw.length).trimStart();
        }
        if (!cards.length) return;
        cards.forEach(card=>tokenizeCard(card,this.lexer));
        return {type,raw:group[0],columns:group[1],cards};
      }
      if (src.startsWith('<Card ')) {
        const card = readCard(src);
        if (card) return {type,raw:card.raw,cards:[tokenizeCard(card,this.lexer)]};
      }
    },
    renderer({cards, columns, steps}) {
      if (steps) {
        const items = steps.map(({title,tokens},index)=>
          `<li class="doc-step"><span class="doc-step-number" aria-hidden="true">${index+1}</span><div class="doc-step-content"><p class="doc-step-title">${E(title)}</p>${this.parser.parse(tokens)}</div></li>`);
        return `<ol class="doc-steps" role="list">${items.join('')}</ol>\n`;
      }
      const html = cards.map(card=>{
        if (/^[\p{L}\p{N}\p{M}_-]+$/u.test(card.anchor ?? '')) registerAnchor(card.anchor,card.title,3);
        return renderCard(card,this.parser,resolveURL);
      }).join('');
      return columns ? `<div class="doc-card-group doc-card-group--cols-${columns}">${html}</div>\n` : html+'\n';
    },
  };
}
