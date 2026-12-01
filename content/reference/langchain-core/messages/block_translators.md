---
source: https://reference.langchain.com/python/langchain-core/messages/block_translators
title: block_translators
kind: module
descriptionZh: 将模型提供商返回的内容转换为标准内容块。
qualifiedName: langchain_core.messages.block_translators
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/block_translators/__init__.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将模型提供商返回的内容转换为标准内容块。

如果消息的 `response_metadata` 设置了 `model_provider`，`AIMessage` 会优先尝试该提供商专用的转换器。因此，每个提供商转换器都必须处理该提供商可能返回的所有内容类型，包括文本。

如果未设置提供商，或该提供商没有注册转换器，`AIMessage` 会回退到 `BaseMessage` 的实现，尽可能把消息内容解析为内容块。

## 属性 {#properties}

- <span id="member-PROVIDER_TRANSLATORS-0"></span>[`PROVIDER_TRANSLATORS: dict[str, dict[str, Callable[..., list[types.ContentBlock]]]]`](https://reference.langchain.com/python/langchain-core/messages/block_translators/PROVIDER_TRANSLATORS)

## 函数 {#functions}

- <span id="member-register_translator-0"></span>[`register_translator()`](https://reference.langchain.com/python/langchain-core/messages/block_translators/register_translator)
- <span id="member-get_translator-1"></span>[`get_translator()`](https://reference.langchain.com/python/langchain-core/messages/block_translators/get_translator)

## 类 {#classes}

- <span id="member-AIMessage-0"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)
- <span id="member-AIMessageChunk-1"></span>[`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk)

## 子模块 {#modules}

- <span id="member-types-0"></span>[`types`](https://reference.langchain.com/python/langchain-core/messages/content)
- <span id="member-openai-1"></span>[`openai`](https://reference.langchain.com/python/langchain-core/messages/block_translators/openai)
- <span id="member-google_vertexai-2"></span>[`google_vertexai`](https://reference.langchain.com/python/langchain-core/messages/block_translators/google_vertexai)
- <span id="member-bedrock-3"></span>[`bedrock`](https://reference.langchain.com/python/langchain-core/messages/block_translators/bedrock)
- <span id="member-langchain_v0-4"></span>[`langchain_v0`](https://reference.langchain.com/python/langchain-core/messages/block_translators/langchain_v0)
- <span id="member-bedrock_converse-5"></span>[`bedrock_converse`](https://reference.langchain.com/python/langchain-core/messages/block_translators/bedrock_converse)
- <span id="member-google_genai-6"></span>[`google_genai`](https://reference.langchain.com/python/langchain-core/messages/block_translators/google_genai)
- <span id="member-groq-7"></span>[`groq`](https://reference.langchain.com/python/langchain-core/messages/block_translators/groq)
- <span id="member-anthropic-8"></span>[`anthropic`](https://reference.langchain.com/python/langchain-core/messages/block_translators/anthropic)
