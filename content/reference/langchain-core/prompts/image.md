---
source: https://reference.langchain.com/python/langchain-core/prompts/image
title: image
kind: module
descriptionZh: 用于多模态模型的图像提示模板。
qualifiedName: langchain_core.prompts.image
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/image.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于多模态模型的图像提示模板。

## 属性 {#properties}

- <span id="member-DEFAULT_FORMATTER_MAPPING-0"></span>[`DEFAULT_FORMATTER_MAPPING: dict[str, Callable[..., str]]`](https://reference.langchain.com/python/langchain-core/prompts/string/DEFAULT_FORMATTER_MAPPING)
- <span id="member-PromptTemplateFormat-1"></span>[`PromptTemplateFormat: Literal['f-string', 'mustache', 'jinja2']`](https://reference.langchain.com/python/langchain-core/prompts/string/PromptTemplateFormat)

## 函数 {#functions}

- <span id="member-get_template_variables-0"></span>[`get_template_variables()`](https://reference.langchain.com/python/langchain-core/prompts/string/get_template_variables)：获取模板中的变量。
- <span id="member-run_in_executor-1"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行函数。

## 类 {#classes}

- <span id="member-ImagePromptValue-0"></span>[`ImagePromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/ImagePromptValue)：图像形式的提示值。
- <span id="member-ImageURL-1"></span>[`ImageURL`](https://reference.langchain.com/python/langchain-core/prompt_values/ImageURL)：用于多模态模型输入的图像 URL，采用 OpenAI 格式。
- <span id="member-PromptValue-2"></span>[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)：供各类语言模型使用的输入抽象基类。
- <span id="member-BasePromptTemplate-3"></span>[`BasePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate)：所有提示模板的基类，生成格式化的提示。
- <span id="member-ImagePromptTemplate-4"></span>[`ImagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/image/ImagePromptTemplate)：用于多模态模型的图像提示模板。
