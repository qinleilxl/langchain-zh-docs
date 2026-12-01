/**
 * Offline asset regeneration (the normal site build never needs this tool).
 * Install the pinned renderer in a separate directory:
 *   npm install --prefix /tmp/langchain-diagram-tools --ignore-scripts sebastianjs@0.4.0
 *   node scripts/generate-documentation-diagrams.mjs /tmp/langchain-diagram-tools
 */
import { createHash } from 'node:crypto';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Marked } from 'marked';

const toolDir = process.argv[2];
if (!toolDir) throw new Error('Pass the directory with sebastianjs@0.4.0 installed.');
const onlySlug = process.argv[3]?.match(/^--slug=(.+)$/)?.[1];
if (process.argv[3] && !onlySlug) throw new Error('Use --slug=<guide path> for a partial regeneration.');
const tool = createRequire(resolve(toolDir, 'package.json'));
const { render } = await import(pathToFileURL(tool.resolve('sebastianjs')));
const here = new URL('../', import.meta.url);
const read = rel => readFile(new URL(rel, here), 'utf8');
const labels = JSON.parse(await read('data/documentation-diagram-labels.json'));
const generated = new Map();
const manifest = onlySlug ? JSON.parse(await read('data/documentation-diagrams.json')) : {};
if (onlySlug) delete manifest[onlySlug];
const assetPrefix = 'assets/diagrams/mermaid/';
const fontFamily = 'Noto Sans, Noto Sans CJK SC, Microsoft YaHei, sans-serif';
const palettes = {
  light:{
    primaryColor:'#E5F4FF', primaryTextColor:'#030710', primaryBorderColor:'#006DDD',
    lineColor:'#40668D', secondaryColor:'#F6FFDB', tertiaryColor:'#FDF3FF',
    clusterBkg:'#F5F8FC', clusterBorder:'#C5D5E5', edgeLabelBackground:'#F4F8FF',
    actorBkg:'#E5F4FF', actorTextColor:'#17223B', actorBorder:'#64758B', actorLineColor:'#64758B',
    signalColor:'#455467', signalTextColor:'#17223B',
    labelBoxBkgColor:'#EEF1F6', labelBoxBorderColor:'#64758B', labelTextColor:'#455467', loopTextColor:'#455467',
    noteBkgColor:'#FFF5AD', noteBorderColor:'#8B7042', noteTextColor:'#403315',
  },
  dark:{
    primaryColor:'#161F34', primaryTextColor:'#CDE9FF', primaryBorderColor:'#8095AA',
    lineColor:'#B0C2D1', secondaryColor:'#26371E', secondaryTextColor:'#E1EFD1',
    tertiaryColor:'#352642', tertiaryTextColor:'#F7E0FF',
    clusterBkg:'#141C29', clusterBorder:'#556684', edgeLabelBackground:'#202A3A',
    actorBkg:'#161F34', actorTextColor:'#CDE9FF', actorBorder:'#CCCCCC', actorLineColor:'#CCCCCC',
    signalColor:'#CCCCCC', signalTextColor:'#CDE9FF',
    labelBoxBkgColor:'#1F2020', labelBoxBorderColor:'#D3D3D3', labelTextColor:'#CCCCCC', loopTextColor:'#CCCCCC',
    noteBkgColor:'#342819', noteBorderColor:'#AA8B59', noteTextColor:'#FFDFA8',
  },
};

// Add Chinese labels in a separate display-only copy of this diagram. The
// original Mermaid byte string is still the lookup key and copyable source.
const modelLabels = [
  ['as User','as 用户<br/>User'],
  ['as Model','as 模型<br/>Model'],
  ['as Tools','as 工具<br/>Tools'],
  [`"What's the weather in SF and NYC?"`,`旧金山和纽约的天气怎么样？<br/>"What's the weather in SF and NYC?"`],
  ['Analyze request & decide tools needed','分析请求，判断需要哪些工具<br/>Analyze request & decide tools needed'],
  ['par Parallel Tool Calls','par 并行调用工具 / Parallel Tool Calls'],
  ['par Tool Execution','par 执行工具 / Tool Execution'],
  ['SF weather data','旧金山天气数据 / SF weather data'],
  ['NYC weather data','纽约天气数据 / NYC weather data'],
  ['Process results & generate response','汇总结果并生成回复<br/>Process results & generate response'],
  ['"SF: 72°F sunny, NYC: 68°F cloudy"','旧金山晴，72°F；纽约多云，68°F。<br/>"SF: 72°F sunny, NYC: 68°F cloudy"'],
];
const retrievalLabels = {
  'Sources<br>(Google Drive, Slack, Notion, etc.)':'数据来源（如 Google Drive、Slack、Notion）',
  'Document Loaders':'文档加载器', Documents:'文档', 'Split into chunks':'切分文档',
  'Turn into embeddings':'生成嵌入', 'Vector Store':'向量存储', 'User Query':'用户查询',
  'Query embedding':'查询嵌入', Retriever:'检索器', 'LLM uses retrieved info':'模型利用检索结果',
  Answer:'答案', 'User Question':'用户问题', 'Retrieve Relevant Documents':'检索相关文档',
  'Generate Answer':'生成答案', 'Return Answer to User':'将答案返回给用户',
  'User Input / Question':'用户输入或问题', 'Agent (LLM)':'智能体（LLM）',
  'Need external info?':'需要外部信息吗？','Search using tool(s)':'调用工具搜索',
  'Enough to answer?':'信息足够作答吗？','Generate final answer':'生成最终答案',
  'Return to user':'返回给用户','Query Enhancement':'增强查询','Retrieve Documents':'检索文档',
  'Sufficient Info?':'信息足够吗？','Refine Query':'优化查询','Answer Quality OK?':'答案质量达标吗？',
  'Try Different Approach?':'换一种方法吗？','Return Best Answer':'返回最佳答案','Return to User':'返回给用户',
};
function bilingualRetrieval(definition) {
  let changed = 0;
  // Translate only quoted or unquoted complete node labels, not class names or edges.
  const labels = definition.replace(/([\[{])("?)([^"\]\}\r\n]+)\2([\]}])/g, (original, open, quote, label, close) => {
    if (!Object.hasOwn(retrievalLabels,label)) return original;
    changed++;
    return open+'"'+retrievalLabels[label]+'<br/>'+label+'"'+close;
  });
  if (changed < 4) throw new Error('Outdated bilingual TypeScript retrieval diagram labels.');
  return labels.replaceAll('-- Yes -->','-->|是 / Yes|').replaceAll('-- No -->','-->|否 / No|');
}

const marked = new Marked({gfm:true});
for (const label of Object.keys(labels)) {
  const separator = label.lastIndexOf('/');
  const slug = label.slice(0, separator);
  if (onlySlug && onlySlug !== slug) continue;
  const sequence = Number(label.slice(separator + 1));
  if (!/^[a-z][a-z0-9-]*(?:\/[a-z][a-z0-9-]*)*$/.test(slug) || !Number.isSafeInteger(sequence) || sequence < 1) {
    throw new Error(`Invalid diagram name: ${label}`);
  }
  if (!generated.has(slug)) {
    const source = await read(`content/${slug}.md`);
    const diagrams = [];
    marked.walkTokens(marked.lexer(source), token => {
      if (token.type === 'code' && /^mermaid(?:\s|$)/.test(token.lang || '')) diagrams.push(token.text);
    });
    generated.set(slug, diagrams);
  }
  const source = generated.get(slug)[sequence - 1];
  if (!source) throw new Error(`Could not find diagram: ${label}`);
  const hash = createHash('sha256').update(source).digest('hex');
  manifest[slug] ??= {};
  // The two identical subagent flowcharts share one static image.
  if (manifest[slug][hash]) continue;
  // Keep the input source untouched in the viewer. Render a separate copy
  // without inline initialization directives or potentially active syntax.
  let definition = source.replace(/^\s*%%\{[\s\S]*?\}%%\s*\n/, '');
  if (!/^(?:flowchart|graph|sequenceDiagram)\b/.test(definition) ||
      /^\s*(?:%%\{|click\b|links?\b|cssClass\b|style.*url\(|@import\b)/m.test(definition)) {
    throw new Error(`Unsupported or active Mermaid syntax in ${label}`);
  }
  if (label === 'models/1') {
    for (const [original, localized] of modelLabels) {
      if (definition.split(original).length !== 2) throw new Error(`Outdated bilingual diagram label: ${original}`);
      definition = definition.replace(original, localized);
    }
  }
  if (slug === 'typescript/retrieval') definition = bilingualRetrieval(definition);
  const renderOptions = {
    securityLevel:'strict', allowRemoteImages:false, startOnLoad:false,
    portable:true, bakeMarkers:false, flattenLabels:true, htmlLabels:true,
    flowchart:{curve:'basis'}, theme:'base', fontFamily,
  };
  if (label === 'models/1') renderOptions.sequence = { messageMargin:35 };
  for (const [theme, colors] of Object.entries(palettes)) {
    const svg = await render(definition, {
      ...renderOptions,
      themeVariables:{fontFamily, fontSize:'14px', darkMode:theme==='dark', ...colors},
    });
    const { image, width, height } = toSafeImage(svg, label);
    const base = `${assetPrefix}${slug.replaceAll('/', '-')}-${sequence}`;
    if (theme === 'light') {
      manifest[slug][hash] = {src:`/${base}.svg`, darkSrc:`/${base}-dark.svg`, alt:labels[label], width, height};
    } else if (manifest[slug][hash].width !== width || manifest[slug][hash].height !== height) {
      throw new Error(`Diagram size differs by theme in ${label}`);
    }
    const file = `${base}${theme === 'dark' ? '-dark' : ''}.svg`;
    await mkdir(fileURLToPath(new URL(assetPrefix, here)), {recursive:true});
    await writeFile(new URL(file, here), image+'\n');
  }
}
if (onlySlug && !manifest[onlySlug]) throw new Error('No diagrams configured for '+onlySlug);
await writeFile(new URL('data/documentation-diagrams.json', here), JSON.stringify(manifest, null, 2)+'\n');

function toSafeImage(svg, label) {
  // The portable pass already inlines paint. Remove unneeded stylesheets and
  // reject rather than publish any active markup or URL-bearing SVG.
  let portable = svg.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    // Mermaid puts the node stroke on a parent group. SVG text must not
    // inherit that outline after the labels are flattened from HTML.
    .replace(/<(?:text|tspan)\b[^>]*>/g, tag => tag
      .replace(/\sstroke="[^"]*"/g, '')
      .replace(/>$/, ' stroke="none">'));
  const box = /\bviewBox="([^"]+)"/.exec(portable)?.[1].trim().split(/\s+/).map(Number) || [];
  const [,, width, height] = box.map(Math.ceil);
  if (box.length !== 4 || !box.every(Number.isFinite) || width <= 0 || height <= 0 ||
      !portable.startsWith('<svg ') || !portable.includes('<text') ||
      /<(?:!DOCTYPE|!ENTITY|script|foreignObject|image|a|iframe|animate\w*|set|style)\b|(?:\s(?:[\w-]+:)?(?:href|src|on[a-z]+)\s*=)|@import\b|javascript:|(?:https?:)?\/\/(?!www\.w3\.org\/)/i.test(portable) ||
      [...portable.matchAll(/url\(([^)]*)\)/gi)].some(([,ref]) => !/^#[\w-]+$/.test(ref.trim()))) {
    throw new Error(`Invalid or active SVG output in ${label}`);
  }
  const image = portable.replace(/^<svg[^>]*>/, root => root
    .replace(/\sstyle="[^"]*"/,'')
    .replace(/\swidth="[^"]*"/,` width="${width}" height="${height}"`));
  return { image, width, height };
}
