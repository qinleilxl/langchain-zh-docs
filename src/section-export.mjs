const marker = /^ {0,3}>[ \t]*\[(tab|accordion|card)\](?:[ \t]|$)/u;
const quote = /^ {0,3}>/u;
const quoteBreak = /^ {0,3}>[ \t]*$/u;
const trailingEmpty = /^\s*$/u;
const fenceMark = /^ {0,3}(`{3,}|~{3,})(.*)$/u;

// Some Mintlify exports separate the label and following blockquote paragraphs
// with an unquoted blank line after an explicit quoted break. Only reconnect
// that pattern in component quotes, never in code or ordinary blockquotes.
export function repairSectionExportQuotes(markdown) {
  const lines = markdown.split('\n');
  let documentFence, quoteFence, component = false;
  return lines.filter((line, i) => {
    const mainFence = fenceMark.exec(line);
    if (documentFence) {
      if (mainFence?.[1][0] === documentFence[0] && mainFence[1].length >= documentFence.length && !mainFence[2].trim()) documentFence = undefined;
      return true;
    }
    if (mainFence) { documentFence = mainFence[1]; component = false; return true; }
    if (quote.test(line)) {
      const subFence = fenceMark.exec(line.replace(/^ {0,3}> ?/u, ''));
      if (quoteFence) {
        if (subFence?.[1][0] === quoteFence[0] && subFence[1].length >= quoteFence.length && !subFence[2].trim()) quoteFence = undefined;
      } else if (subFence) quoteFence = subFence[1];
      else if (marker.test(line)) component = true;
      return true;
    }
    if (component && !quoteFence && trailingEmpty.test(line) && quoteBreak.test(lines[i-1] ?? '') &&
        quote.test(lines[i+1] ?? '') && !marker.test(lines[i+1])) return false;
    component = false;
    quoteFence = undefined;
    return true;
  }).join('\n');
}

export function renderSectionExportCard(text, parseBlock, parseInline) {
  const lines = text.split('\n');
  const head = /^\[card\][ \t]+(.+)$/u.exec(lines[0]);
  if (!head) return null;
  const heading = parseInline(head[1]);
  // The inline renderer has already checked and escaped the URL. Use its
  // result instead of parsing URLs with a second Markdown implementation.
  const link = /^<a href="([^"]+)"(?: title="[^"]*")?>([\s\S]*?)<\/a>$/u.exec(heading);
  const html = parseBlock(lines.slice(1).join('\n').trim());
  const nestedLink = /<a\b/iu.test(html);
  const allLink = link && !nestedLink;
  const tag = allLink ? 'a' : 'div';
  const headingHTML = allLink ? link[2] : heading;
  return `<!--doc-export-card--><${tag} class="doc-card"${allLink ? ` href="${link[1]}"` : ''}><strong class="doc-card-title">${headingHTML}</strong>${html ? `<div class="doc-card-description">${html}</div>` : ''}</${tag}><!--/doc-export-card-->\n`;
}

const exportedCardRun = /(?:<!--doc-export-card-->[\s\S]*?<!--\/doc-export-card-->[ \t\r\n]*){2,}/gu;
export function groupSectionExportCards(html) {
  return html.replace(exportedCardRun, cards => `<div class="doc-card-group doc-card-group--cols-2">${cards.trim()}</div>\n`)
    .replace(/<!--\/?doc-export-card-->/gu, '');
}
