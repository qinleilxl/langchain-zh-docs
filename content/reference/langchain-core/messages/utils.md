---
source: https://reference.langchain.com/python/langchain-core/messages/utils
title: utils
kind: module
descriptionZh: 此模块提供处理消息的实用函数。
qualifiedName: langchain_core.messages.utils
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

此模块提供处理消息的实用函数。

这些函数可用于：

* 将消息转换为字符串（序列化）。
* 将消息字典转换为消息对象（反序列化）。
* 按名称、类型、ID 等条件筛选消息列表。

## 属性 {#properties}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langchain-core/messages/utils/logger)
- <span id="member-AnyMessage-1"></span>[`AnyMessage`](https://reference.langchain.com/python/langchain-core/messages/utils/AnyMessage)

## 函数 {#functions}

- <span id="member-create_message-0"></span>[`create_message()`](https://reference.langchain.com/python/langchain-core/exceptions/create_message)
- <span id="member-convert_to_openai_data_block-1"></span>[`convert_to_openai_data_block()`](https://reference.langchain.com/python/langchain-core/messages/block_translators/openai/convert_to_openai_data_block)
- <span id="member-is_data_content_block-2"></span>[`is_data_content_block()`](https://reference.langchain.com/python/langchain-core/messages/content/is_data_content_block)
- <span id="member-get_model_json_schema-3"></span>[`get_model_json_schema()`](https://reference.langchain.com/python/langchain-core/utils/pydantic/model_json_schema)
- <span id="member-get_buffer_string-4"></span>[`get_buffer_string()`](https://reference.langchain.com/python/langchain-core/messages/utils/get_buffer_string)
- <span id="member-messages_from_dict-5"></span>[`messages_from_dict()`](https://reference.langchain.com/python/langchain-core/messages/utils/messages_from_dict)
- <span id="member-message_chunk_to_message-6"></span>[`message_chunk_to_message()`](https://reference.langchain.com/python/langchain-core/messages/utils/message_chunk_to_message)
- <span id="member-convert_to_messages-7"></span>[`convert_to_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/convert_to_messages)
- <span id="member-filter_messages-8"></span>[`filter_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/filter_messages)
- <span id="member-merge_message_runs-9"></span>[`merge_message_runs()`](https://reference.langchain.com/python/langchain-core/messages/utils/merge_message_runs)
- <span id="member-trim_messages-10"></span>[`trim_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/trim_messages)
- <span id="member-convert_to_openai_messages-11"></span>[`convert_to_openai_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/convert_to_openai_messages)
- <span id="member-count_tokens_approximately-12"></span>[`count_tokens_approximately()`](https://reference.langchain.com/python/langchain-core/messages/utils/count_tokens_approximately)

## 类 {#classes}

- <span id="member-ErrorCode-0"></span>[`ErrorCode`](https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode)
- <span id="member-AIMessage-1"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)
- <span id="member-AIMessageChunk-2"></span>[`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk)
- <span id="member-BaseMessage-3"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)
- <span id="member-BaseMessageChunk-4"></span>[`BaseMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessageChunk)
- <span id="member-ChatMessage-5"></span>[`ChatMessage`](https://reference.langchain.com/python/langchain-core/messages/chat/ChatMessage)
- <span id="member-ChatMessageChunk-6"></span>[`ChatMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/chat/ChatMessageChunk)
- <span id="member-FunctionMessage-7"></span>[`FunctionMessage`](https://reference.langchain.com/python/langchain-core/messages/function/FunctionMessage)
- <span id="member-FunctionMessageChunk-8"></span>[`FunctionMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/function/FunctionMessageChunk)
- <span id="member-HumanMessage-9"></span>[`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)
- <span id="member-HumanMessageChunk-10"></span>[`HumanMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessageChunk)
- <span id="member-RemoveMessage-11"></span>[`RemoveMessage`](https://reference.langchain.com/python/langchain-core/messages/modifier/RemoveMessage)
- <span id="member-SystemMessage-12"></span>[`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage)
- <span id="member-SystemMessageChunk-13"></span>[`SystemMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessageChunk)
- <span id="member-ToolCall-14"></span>[`ToolCall`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall)
- <span id="member-ToolMessage-15"></span>[`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)
- <span id="member-ToolMessageChunk-16"></span>[`ToolMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessageChunk)
- <span id="member-BaseLanguageModel-17"></span>[`BaseLanguageModel`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel)
- <span id="member-PromptValue-18"></span>[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)
- <span id="member-Runnable-19"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)
- <span id="member-BaseTool-20"></span>[`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)

## 类型别名 {#type-aliases}

- <span id="member-MessageLikeRepresentation-0"></span>[`MessageLikeRepresentation`](https://reference.langchain.com/python/langchain-core/messages/utils/MessageLikeRepresentation)
