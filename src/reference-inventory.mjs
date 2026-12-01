import fs from 'node:fs/promises';

export const REFERENCE_UPSTREAM = 'https://reference.langchain.com';
export const REFERENCE_HOME = '/reference/';
export const REFERENCE_LANGUAGES = Object.freeze([
  {id:'python', label:'Python', home:REFERENCE_HOME, source:REFERENCE_UPSTREAM+'/?lang=python', search:'/assets/reference-search.json'},
  {id:'javascript', label:'TypeScript', home:REFERENCE_HOME+'javascript/', source:REFERENCE_UPSTREAM+'/javascript', search:'/assets/reference-search-javascript.json'},
  {id:'java', label:'Java', home:REFERENCE_HOME+'java/', source:REFERENCE_UPSTREAM+'/java', search:'/assets/reference-search-java.json'},
  {id:'go', label:'Go', home:REFERENCE_HOME+'go/', source:REFERENCE_UPSTREAM+'/go', search:'/assets/reference-search-go.json'},
].map(Object.freeze));
export const referenceLanguage = id => REFERENCE_LANGUAGES.find(item=>item.id===id) ?? null;
export const hasCanonicalReferenceLanding = language => language==='java' || language==='go';
export const officialReferencePath = (language,slug) => '/'+language+'/'+slug;
export const localReferencePath = (language,slug) => REFERENCE_HOME+language+'/'+slug+'/';
export const referenceSourcePath = pathname => pathname.replace(/\/$/,'').replace(/\.mdx?$/,'') || '/';
const segment = /^[A-Za-z0-9_\-$]+(?:\.[A-Za-z0-9_\-$]+)*$/u;
export function validReferenceSlug(language, slug) {
  if (typeof slug!=='string' || slug.length>700) return false;
  const parts=slug.split('/');
  if (parts.length>32 || parts.some(part=>part.length>250)) return false;
  return parts.every((part,i)=>segment.test(language==='javascript' && i===0 && parts.length>=2 ? part.replace(/^@/,'') : part));
}
export function packagePrefix(slug) {
  const parts=slug.split('/');
  return parts.slice(0,parts[0].startsWith('@')?2:1).join('/');
}
export function officialReferenceURL(value) {
  try {
    const u=new URL(value);
    return u.origin===REFERENCE_UPSTREAM && !u.username && !u.password ? u : null;
  } catch { return null; }
}

export async function loadReferenceInventory(file) {
  let raw;
  try { raw=await fs.readFile(file,'utf8'); }
  catch (error) { if (error.code==='ENOENT') return null; throw error; }
  const input=JSON.parse(raw);
  const origin=officialReferenceURL(input?.source);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input?.snapshot) || !origin || !input.languages || typeof input.languages!=='object' || Array.isArray(input.languages)) throw new Error('Invalid API reference inventory metadata');
  const routes=new Map();
  for (const [id,paths] of Object.entries(input.languages)) {
    if (!referenceLanguage(id) || !Array.isArray(paths)) throw new Error('Invalid API reference inventory language: '+id);
    const set=new Set();
    for (const pathname of paths) {
      const prefix='/'+id+'/';
      if (typeof pathname!=='string' || !(pathname==='/'+id && hasCanonicalReferenceLanding(id) || pathname.startsWith(prefix) && validReferenceSlug(id,pathname.slice(prefix.length))) || referenceSourcePath(pathname)!==pathname || set.has(pathname)) throw new Error('Invalid or duplicate API reference inventory path: '+pathname);
      set.add(pathname);
    }
    routes.set(id,set);
  }
  return {snapshot:input.snapshot,source:origin.href,routes};
}
