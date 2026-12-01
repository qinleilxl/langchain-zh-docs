import { createHash } from 'node:crypto';
import { createHighlighter } from 'shiki';
import { escapeHTML as E } from './template.mjs';

// Match the upstream LangChain documentation's Mintlify/Shiki themes.
// Run once at build time. Readers receive static HTML and CSS only.
const themes = { light: 'catppuccin-latte', dark: 'catppuccin-mocha' };
const highlighter = await createHighlighter({
  themes: Object.values(themes),
  langs: [
    'css', 'go', 'http', 'ini', 'java', 'javascript', 'json', 'markdown', 'mermaid',
    'python', 'shellscript', 'shellsession', 'sql', 'svelte', 'toml',
    'tsx', 'typescript', 'vue', 'yaml',
  ],
});
const languages = new Set(highlighter.getLoadedLanguages());
const tokenClasses = new Map();
const tokenStyles = new Map();

function tokenClass(htmlStyle) {
  const style = Object.entries(htmlStyle).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
    .map(([key, value]) => `${key}:${value}`).join(';');
  const existing = tokenClasses.get(style);
  if (existing) return existing;
  // Stable across builds and independent of page traversal and content order.
  const name = 's'+createHash('sha256').update(style).digest('hex').slice(0, 10);
  if (tokenStyles.has(name)) throw new Error('Shiki stylesheet class collision: '+name);
  tokenStyles.set(name, style);
  tokenClasses.set(style, name);
  return name;
}

// Call after rendering the documents. Keep the existing theme selectors and
// share each complete set of Shiki declarations between all highlighted blocks.
export function renderSyntaxStyles() {
  return [...tokenStyles].sort().map(([name, style]) => `.shiki .${name}{${style}}`).join('\n');
}

// Fingerprint the exact bytes browsers receive, including the theme selectors.
export function renderSyntaxStylesheet(themeStyles) {
  const css = themeStyles.trimEnd()+'\n'+renderSyntaxStyles()+'\n';
  const fingerprint = createHash('sha256').update(css).digest('hex').slice(0, 16);
  return {css, href:'/assets/syntax-'+fingerprint+'.css'};
}

export function renderCodeBlock(text, lang) {
  const language = lang ? ` class="language-${E(lang)}"` : '';
  if (!languages.has(lang)) return `<pre tabindex="0"><code${language}>${E(text)}</code></pre>`;

  const { tokens } = highlighter.codeToTokens(text, { lang, themes, defaultColor: false });
  // Serialize token text with the same escaping as plain blocks. Joining
  // with literal newlines keeps copy, selections, and indexing unchanged.
  const lines = tokens.map(line => line.map(({ content, htmlStyle }) => {
    if (!htmlStyle) return E(content);
    return `<span class="${tokenClass(htmlStyle)}">${E(content)}</span>`;
  }).join('')).join('\n');
  return `<pre class="shiki" tabindex="0"><code${language}>${lines}</code></pre>`;
}
