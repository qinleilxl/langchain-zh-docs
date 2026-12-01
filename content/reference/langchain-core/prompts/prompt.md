---
source: https://reference.langchain.com/python/langchain-core/prompts/prompt
title: prompt
kind: module
descriptionZh: 提示模式定义。
qualifiedName: langchain_core.prompts.prompt
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/prompt.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

提示模式定义。

## 属性 {#properties}

- <span id="member-DEFAULT_FORMATTER_MAPPING-0"></span>[`DEFAULT_FORMATTER_MAPPING: dict[str, Callable[..., str]]`](https://reference.langchain.com/python/langchain-core/prompts/string/DEFAULT_FORMATTER_MAPPING)
- <span id="member-PromptTemplateFormat-1"></span>[`PromptTemplateFormat: Literal['f-string', 'mustache', 'jinja2']`](https://reference.langchain.com/python/langchain-core/prompts/string/PromptTemplateFormat)

## 函数 {#functions}

- <span id="member-check_valid_template-0"></span>[`check_valid_template()`](https://reference.langchain.com/python/langchain-core/prompts/string/check_valid_template)：检查模板字符串是否有效。
- <span id="member-get_template_variables-1"></span>[`get_template_variables()`](https://reference.langchain.com/python/langchain-core/prompts/string/get_template_variables)：获取模板中的变量。
- <span id="member-mustache_schema-2"></span>[`mustache_schema()`](https://reference.langchain.com/python/langchain-core/prompts/string/mustache_schema)：提取 Mustache 模板中的变量。

## 类 {#classes}

- <span id="member-StringPromptTemplate-0"></span>[`StringPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/string/StringPromptTemplate)：提供 `format` 方法并生成提示值的字符串提示基类。
- <span id="member-RunnableConfig-1"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：`Runnable` 的配置。
- <span id="member-PromptTemplate-2"></span>[`PromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate)：语言模型的提示模板。
