---
source: https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates
title: few_shot_with_templates
kind: module
descriptionZh: 包含少样本示例的提示模板。
qualifiedName: langchain_core.prompts.few_shot_with_templates
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/few_shot_with_templates.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

包含少样本示例的提示模板。

## 属性 {#properties}

- <span id="member-DEFAULT_FORMATTER_MAPPING-0"></span>[`DEFAULT_FORMATTER_MAPPING: dict[str, Callable[..., str]]`](https://reference.langchain.com/python/langchain-core/prompts/string/DEFAULT_FORMATTER_MAPPING)
- <span id="member-PromptTemplateFormat-1"></span>[`PromptTemplateFormat: Literal['f-string', 'mustache', 'jinja2']`](https://reference.langchain.com/python/langchain-core/prompts/string/PromptTemplateFormat)

## 函数 {#functions}

- <span id="member-deprecated-0"></span>[`deprecated()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：将函数、类或属性标记为已弃用的装饰器。

## 类 {#classes}

- <span id="member-BaseExampleSelector-0"></span>[`BaseExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector)：从候选示例中选出要放入提示的示例的接口。
- <span id="member-PromptTemplate-1"></span>[`PromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate)：语言模型的提示模板。
- <span id="member-StringPromptTemplate-2"></span>[`StringPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/string/StringPromptTemplate)：提供 `format` 方法并生成提示值的字符串提示基类。
- <span id="member-FewShotPromptWithTemplates-3"></span>[`FewShotPromptWithTemplates`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates)：包含少样本示例的提示模板。
