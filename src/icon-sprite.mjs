export const iconSpriteFile = 'assets/ui-icons.svg';

// Compile only fixed, repository-authored glyphs. Keep the entire outer SVG
// on the page so sizing, alignment, class selectors and accessibility stay
// unchanged. A group (rather than a nested SVG) uses the original viewport.
export function compileIconSprite(inlineIcons) {
  const groups = [];
  const links = [];
  for (const [name, icon] of Object.entries(inlineIcons)) {
    const match = /^<svg( [^>]+)>([\s\S]+)<\/svg>$/.exec(icon);
    if (!/^[a-z][a-z0-9-]*$/.test(name) || !match) {
      throw new Error('Invalid shared SVG icon: '+name);
    }
    const [,attributes,shapes] = match;
    groups.push(`<g id="${name}">${shapes}</g>`);
    links.push([name,`<svg${attributes}><use href="/${iconSpriteFile}#${name}"/></svg>`]);
  }
  return {
    icons: Object.fromEntries(links),
    iconSprite: `<svg xmlns="http://www.w3.org/2000/svg"><defs>${groups.join('')}</defs></svg>\n`,
  };
}
