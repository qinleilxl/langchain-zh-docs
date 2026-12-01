---
source: https://reference.langchain.com/python/langchain-core/messages/ai
title: ai
kind: module
descriptionZh: 定义模型返回的 AI 消息和流式消息分块，并提供合并分块及计算 token 用量的实用函数。
qualifiedName: langchain_core.messages.ai
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

定义模型返回的 AI 消息和流式消息分块，并提供合并分块及计算 token 用量的实用函数。

## 属性 {#properties}

- <span id="member-LC_AUTO_PREFIX-0"></span>[`LC_AUTO_PREFIX: str`](https://reference.langchain.com/python/langchain-core/utils/utils/LC_AUTO_PREFIX)
- <span id="member-LC_ID_PREFIX-1"></span>[`LC_ID_PREFIX: str`](https://reference.langchain.com/python/langchain-core/utils/utils/LC_ID_PREFIX)
- <span id="member-logger-2"></span>[`logger`](https://reference.langchain.com/python/langchain-core/messages/ai/logger)

## 函数 {#functions}

- <span id="member-merge_content-0"></span>[`merge_content()`](https://reference.langchain.com/python/langchain-core/messages/base/merge_content)
- <span id="member-default_tool_chunk_parser-1"></span>[`default_tool_chunk_parser()`](https://reference.langchain.com/python/langchain-core/messages/tool/default_tool_chunk_parser)
- <span id="member-default_tool_parser-2"></span>[`default_tool_parser()`](https://reference.langchain.com/python/langchain-core/messages/tool/default_tool_parser)
- <span id="member-create_invalid_tool_call-3"></span>[`create_invalid_tool_call()`](https://reference.langchain.com/python/langchain-core/messages/tool/invalid_tool_call)
- <span id="member-create_tool_call-4"></span>[`create_tool_call()`](https://reference.langchain.com/python/langchain-core/messages/tool/tool_call)
- <span id="member-create_tool_call_chunk-5"></span>[`create_tool_call_chunk()`](https://reference.langchain.com/python/langchain-core/messages/tool/tool_call_chunk)
- <span id="member-merge_dicts-6"></span>[`merge_dicts()`](https://reference.langchain.com/python/langchain-core/utils/_merge/merge_dicts)
- <span id="member-merge_lists-7"></span>[`merge_lists()`](https://reference.langchain.com/python/langchain-core/utils/_merge/merge_lists)
- <span id="member-parse_partial_json-8"></span>[`parse_partial_json()`](https://reference.langchain.com/python/langchain-core/utils/json/parse_partial_json)
- <span id="member-add_ai_message_chunks-9"></span>[`add_ai_message_chunks()`](https://reference.langchain.com/python/langchain-core/messages/ai/add_ai_message_chunks)
- <span id="member-add_usage-10"></span>[`add_usage()`](https://reference.langchain.com/python/langchain-core/messages/ai/add_usage)
- <span id="member-subtract_usage-11"></span>[`subtract_usage()`](https://reference.langchain.com/python/langchain-core/messages/ai/subtract_usage)

## 类 {#classes}

- <span id="member-BaseMessage-0"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)
- <span id="member-BaseMessageChunk-1"></span>[`BaseMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessageChunk)
- <span id="member-InvalidToolCall-2"></span>[`InvalidToolCall`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall)
- <span id="member-ToolCall-3"></span>[`ToolCall`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall)
- <span id="member-ToolCallChunk-4"></span>[`ToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCallChunk)
- <span id="member-InputTokenDetails-5"></span>[`InputTokenDetails`](https://reference.langchain.com/python/langchain-core/messages/ai/InputTokenDetails)
- <span id="member-OutputTokenDetails-6"></span>[`OutputTokenDetails`](https://reference.langchain.com/python/langchain-core/messages/ai/OutputTokenDetails)
- <span id="member-UsageMetadata-7"></span>[`UsageMetadata`](https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata)
- <span id="member-AIMessage-8"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)
- <span id="member-AIMessageChunk-9"></span>[`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk)

## 子模块 {#modules}

- <span id="member-types-0"></span>[`types`](https://reference.langchain.com/python/langchain-core/messages/content)
