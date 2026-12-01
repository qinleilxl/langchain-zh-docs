---
source: https://reference.langchain.com/python/langchain-core/prompts/base
title: base
kind: module
descriptionZh: 提示模板的基类。
qualifiedName: langchain_core.prompts.base
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/base.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

提示模板的基类。

## 属性 {#properties}

- <span id="member-FormatOutputType-0"></span>[`FormatOutputType`](https://reference.langchain.com/python/langchain-core/prompts/base/FormatOutputType)

## 函数 {#functions}

- <span id="member-deprecated-0"></span>[`deprecated()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：将函数、类或属性标记为已弃用的装饰器。
- <span id="member-suppress_langchain_deprecation_warning-1"></span>[`suppress_langchain_deprecation_warning()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/suppress_langchain_deprecation_warning)：抑制 `LangChainDeprecationWarning` 的上下文管理器。
- <span id="member-create_message-2"></span>[`create_message()`](https://reference.langchain.com/python/langchain-core/exceptions/create_message)：创建带有 LangChain 故障排查指南链接的消息。
- <span id="member-dumpd-3"></span>[`dumpd()`](https://reference.langchain.com/python/langchain-core/load/dump/dumpd)：返回对象的字典表示。
- <span id="member-ensure_config-4"></span>[`ensure_config()`](https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config)：确保配置是一个包含全部所需键的字典。
- <span id="member-create_model_v2-5"></span>[`create_model_v2()`](https://reference.langchain.com/python/langchain-core/utils/pydantic/create_model_v2)：根据给定字段定义创建 Pydantic 模型。
- <span id="member-format_document-6"></span>[`format_document()`](https://reference.langchain.com/python/langchain-core/prompts/base/format_document)：用提示模板将文档格式化为字符串。
- <span id="member-aformat_document-7"></span>[`aformat_document()`](https://reference.langchain.com/python/langchain-core/prompts/base/aformat_document)：用提示模板异步将文档格式化为字符串。

## 类 {#classes}

- <span id="member-ErrorCode-0"></span>[`ErrorCode`](https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode)：错误代码。
- <span id="member-BaseOutputParser-1"></span>[`BaseOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser)：解析大语言模型输出的基类。
- <span id="member-ChatPromptValueConcrete-2"></span>[`ChatPromptValueConcrete`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValueConcrete)：显式列出可接受消息类型的聊天提示值。
- <span id="member-PromptValue-3"></span>[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)：供各类语言模型使用的输入抽象基类。
- <span id="member-StringPromptValue-4"></span>[`StringPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue)：字符串形式的提示值。
- <span id="member-RunnableSerializable-5"></span>[`RunnableSerializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable)：可序列化为 JSON 的 `Runnable`。
- <span id="member-RunnableConfig-6"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：`Runnable` 的配置。
- <span id="member-Document-7"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：存储一段文本及其关联元数据的类。
- <span id="member-BasePromptTemplate-8"></span>[`BasePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate)：所有提示模板的基类，生成格式化的提示。
