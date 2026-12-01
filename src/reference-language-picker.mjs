import { escapeHTML as E, icons } from './template.mjs';
import { REFERENCE_LANGUAGES } from './reference-inventory.mjs';

const openSourceLanguages=REFERENCE_LANGUAGES.filter(({id})=>id==='python'||id==='javascript');
export const referenceLanguageLabel=({label})=>label;

export const referenceLanguageIcon=({id})=>icons['ref-'+id];
const optionContents=language=>`<span class="language-icon">${referenceLanguageIcon(language)}</span><span lang="en">${E(referenceLanguageLabel(language))}</span>`;

export function referenceLanguagePicker(language, product, activePath) {
  // In the official reference Java and Go are available only under LangSmith.
  const available=product==='langsmith'?REFERENCE_LANGUAGES:openSourceLanguages;
  const label=referenceLanguageLabel(language);
  const options=available.map(option=>{
    const current=option.id===language.id;
    const target=current?activePath:language.productLinks.get(option.id)?.[product]||option.home;
    return `<a href="${E(target)}"${current?' aria-current="true"':''}>${optionContents(option)}${current?icons.check:''}</a>`;
  }).join('');
  return `<details class="dropdown language-picker ref-language-picker"><summary aria-label="切换参考语言，当前 ${E(label)}">${optionContents(language)}${icons.chevron}</summary><div class="dropdown-panel" role="group" aria-label="API 参考语言">${options}</div></details>`;
}
