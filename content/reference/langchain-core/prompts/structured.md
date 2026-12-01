---
source: https://reference.langchain.com/python/langchain-core/prompts/structured
title: structured
kind: module
descriptionZh: 语言模型的结构化提示模板。
qualifiedName: langchain_core.prompts.structured
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/structured.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

语言模型的结构化提示模板。

## 属性 {#properties}

- <span id="member-PromptTemplateFormat-0"></span>[`PromptTemplateFormat: Literal['f-string', 'mustache', 'jinja2']`](https://reference.langchain.com/python/langchain-core/prompts/string/PromptTemplateFormat)
- <span id="member-Other-1"></span>[`Other`](https://reference.langchain.com/python/langchain-core/runnables/base/Other)

## 函数 {#functions}

- <span id="member-beta-0"></span>[`beta()`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/beta)：将函数、类或属性标记为测试版的装饰器。
- <span id="member-get_pydantic_field_names-1"></span>[`get_pydantic_field_names()`](https://reference.langchain.com/python/langchain-core/utils/utils/get_pydantic_field_names)：获取 Pydantic 类的字段名，包括别名。

## 类 {#classes}

- <span id="member-BaseLanguageModel-0"></span>[`BaseLanguageModel`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel)：连接语言模型的抽象基类。
- <span id="member-PromptValue-1"></span>[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)：供各类语言模型使用的输入抽象基类。
- <span id="member-ChatPromptTemplate-2"></span>[`ChatPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate)：适用于聊天模型的提示模板。
- <span id="member-Runnable-3"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)：可调用、批处理、流式执行、转换和组合的工作单元。
- <span id="member-RunnableSequence-4"></span>[`RunnableSequence`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence)：由多个 `Runnable` 组成的序列。前一步的输出是后一步的输入。
- <span id="member-RunnableSerializable-5"></span>[`RunnableSerializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable)：可序列化为 JSON 的 `Runnable`。
- <span id="member-StructuredPrompt-6"></span>[`StructuredPrompt`](https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt)：语言模型的结构化提示模板。

## 类型别名 {#type-aliases}

- <span id="member-MessageLikeRepresentation-0"></span>[`MessageLikeRepresentation`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessageLikeRepresentation)
