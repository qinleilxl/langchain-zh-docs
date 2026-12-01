---
source: https://reference.langchain.com/python/langchain-core/messages
title: messages
kind: module
descriptionZh: 消息是用于提示词和聊天对话的对象。
qualifiedName: langchain_core.messages
status: translated
version: 1.8.0
since: 0.1.47
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/__init__.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

**消息**是用于提示词和聊天对话的对象。

## 属性 {#properties}

- <span id="member-LC_AUTO_PREFIX-0"></span>[`LC_AUTO_PREFIX: str`](https://reference.langchain.com/python/langchain-core/utils/utils/LC_AUTO_PREFIX)
- <span id="member-LC_ID_PREFIX-1"></span>[`LC_ID_PREFIX: str`](https://reference.langchain.com/python/langchain-core/utils/utils/LC_ID_PREFIX)
- <span id="member-AnyMessage-2"></span>[`AnyMessage`](https://reference.langchain.com/python/langchain-core/messages/utils/AnyMessage)

## 函数 {#functions}

- <span id="member-import_attr-0"></span>[`import_attr()`](https://reference.langchain.com/python/langchain-core/_import_utils/import_attr)
- <span id="member-ensure_id-1"></span>[`ensure_id()`](https://reference.langchain.com/python/langchain-core/utils/utils/ensure_id)
- <span id="member-merge_content-2"></span>[`merge_content()`](https://reference.langchain.com/python/langchain-core/messages/base/merge_content)
- <span id="member-message_to_dict-3"></span>[`message_to_dict()`](https://reference.langchain.com/python/langchain-core/messages/base/message_to_dict)
- <span id="member-messages_to_dict-4"></span>[`messages_to_dict()`](https://reference.langchain.com/python/langchain-core/messages/base/messages_to_dict)
- <span id="member-convert_to_openai_data_block-5"></span>[`convert_to_openai_data_block()`](https://reference.langchain.com/python/langchain-core/messages/block_translators/openai/convert_to_openai_data_block)
- <span id="member-convert_to_openai_image_block-6"></span>[`convert_to_openai_image_block()`](https://reference.langchain.com/python/langchain-core/messages/block_translators/openai/convert_to_openai_image_block)
- <span id="member-is_data_content_block-7"></span>[`is_data_content_block()`](https://reference.langchain.com/python/langchain-core/messages/content/is_data_content_block)
- <span id="member-add_notification_metadata-8"></span>[`add_notification_metadata()`](https://reference.langchain.com/python/langchain-core/messages/notification/add_notification_metadata)
- <span id="member-get_notification_metadata-9"></span>[`get_notification_metadata()`](https://reference.langchain.com/python/langchain-core/messages/notification/get_notification_metadata)
- <span id="member-convert_to_messages-10"></span>[`convert_to_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/convert_to_messages)
- <span id="member-convert_to_openai_messages-11"></span>[`convert_to_openai_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/convert_to_openai_messages)
- <span id="member-filter_messages-12"></span>[`filter_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/filter_messages)
- <span id="member-get_buffer_string-13"></span>[`get_buffer_string()`](https://reference.langchain.com/python/langchain-core/messages/utils/get_buffer_string)
- <span id="member-merge_message_runs-14"></span>[`merge_message_runs()`](https://reference.langchain.com/python/langchain-core/messages/utils/merge_message_runs)
- <span id="member-message_chunk_to_message-15"></span>[`message_chunk_to_message()`](https://reference.langchain.com/python/langchain-core/messages/utils/message_chunk_to_message)
- <span id="member-messages_from_dict-16"></span>[`messages_from_dict()`](https://reference.langchain.com/python/langchain-core/messages/utils/messages_from_dict)
- <span id="member-trim_messages-17"></span>[`trim_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/trim_messages)

## 类 {#classes}

- <span id="member-AIMessage-0"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)
- <span id="member-AIMessageChunk-1"></span>[`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk)
- <span id="member-InputTokenDetails-2"></span>[`InputTokenDetails`](https://reference.langchain.com/python/langchain-core/messages/ai/InputTokenDetails)
- <span id="member-OutputTokenDetails-3"></span>[`OutputTokenDetails`](https://reference.langchain.com/python/langchain-core/messages/ai/OutputTokenDetails)
- <span id="member-UsageMetadata-4"></span>[`UsageMetadata`](https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata)
- <span id="member-BaseMessage-5"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)
- <span id="member-BaseMessageChunk-6"></span>[`BaseMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessageChunk)
- <span id="member-ChatMessage-7"></span>[`ChatMessage`](https://reference.langchain.com/python/langchain-core/messages/chat/ChatMessage)
- <span id="member-ChatMessageChunk-8"></span>[`ChatMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/chat/ChatMessageChunk)
- <span id="member-AudioContentBlock-9"></span>[`AudioContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/AudioContentBlock)
- <span id="member-Citation-10"></span>[`Citation`](https://reference.langchain.com/python/langchain-core/messages/content/Citation)
- <span id="member-FileContentBlock-11"></span>[`FileContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock)
- <span id="member-ImageContentBlock-12"></span>[`ImageContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ImageContentBlock)
- <span id="member-InvalidToolCall-13"></span>[`InvalidToolCall`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall)
- <span id="member-NonStandardAnnotation-14"></span>[`NonStandardAnnotation`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardAnnotation)
- <span id="member-NonStandardContentBlock-15"></span>[`NonStandardContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardContentBlock)
- <span id="member-PlainTextContentBlock-16"></span>[`PlainTextContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock)
- <span id="member-ReasoningContentBlock-17"></span>[`ReasoningContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ReasoningContentBlock)
- <span id="member-RefusalContentBlock-18"></span>[`RefusalContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/RefusalContentBlock)
- <span id="member-ServerToolCall-19"></span>[`ServerToolCall`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCall)
- <span id="member-ServerToolCallChunk-20"></span>[`ServerToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk)
- <span id="member-ServerToolResult-21"></span>[`ServerToolResult`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult)
- <span id="member-TextContentBlock-22"></span>[`TextContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/TextContentBlock)
- <span id="member-VideoContentBlock-23"></span>[`VideoContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock)
- <span id="member-FunctionMessage-24"></span>[`FunctionMessage`](https://reference.langchain.com/python/langchain-core/messages/function/FunctionMessage)
- <span id="member-FunctionMessageChunk-25"></span>[`FunctionMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/function/FunctionMessageChunk)
- <span id="member-HumanMessage-26"></span>[`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)
- <span id="member-HumanMessageChunk-27"></span>[`HumanMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessageChunk)
- <span id="member-RemoveMessage-28"></span>[`RemoveMessage`](https://reference.langchain.com/python/langchain-core/messages/modifier/RemoveMessage)
- <span id="member-NotificationMetadata-29"></span>[`NotificationMetadata`](https://reference.langchain.com/python/langchain-core/messages/notification/NotificationMetadata)
- <span id="member-SystemMessage-30"></span>[`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage)
- <span id="member-SystemMessageChunk-31"></span>[`SystemMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessageChunk)
- <span id="member-ToolCall-32"></span>[`ToolCall`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall)
- <span id="member-ToolCallChunk-33"></span>[`ToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCallChunk)
- <span id="member-ToolMessage-34"></span>[`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)
- <span id="member-ToolMessageChunk-35"></span>[`ToolMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessageChunk)

## 类型别名 {#type-aliases}

- <span id="member-Annotation-0"></span>[`Annotation`](https://reference.langchain.com/python/langchain-core/messages/content/Annotation)
- <span id="member-ContentBlock-1"></span>[`ContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ContentBlock)
- <span id="member-DataContentBlock-2"></span>[`DataContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/DataContentBlock)
- <span id="member-MessageLikeRepresentation-3"></span>[`MessageLikeRepresentation`](https://reference.langchain.com/python/langchain-core/messages/utils/MessageLikeRepresentation)

## 子模块 {#modules}

- <span id="member-base-0"></span>[`base`](https://reference.langchain.com/python/langchain-core/messages/base)
- <span id="member-modifier-1"></span>[`modifier`](https://reference.langchain.com/python/langchain-core/messages/modifier)
- <span id="member-system-2"></span>[`system`](https://reference.langchain.com/python/langchain-core/messages/system)
- <span id="member-tool-3"></span>[`tool`](https://reference.langchain.com/python/langchain-core/messages/tool)
- <span id="member-utils-4"></span>[`utils`](https://reference.langchain.com/python/langchain-core/messages/utils)
- <span id="member-function-5"></span>[`function`](https://reference.langchain.com/python/langchain-core/messages/function)
- <span id="member-notification-6"></span>[`notification`](https://reference.langchain.com/python/langchain-core/messages/notification)
- <span id="member-human-7"></span>[`human`](https://reference.langchain.com/python/langchain-core/messages/human)
- <span id="member-ai-8"></span>[`ai`](https://reference.langchain.com/python/langchain-core/messages/ai)
- <span id="member-content-9"></span>[`content`](https://reference.langchain.com/python/langchain-core/messages/content)
- <span id="member-chat-10"></span>[`chat`](https://reference.langchain.com/python/langchain-core/messages/chat)
- <span id="member-block_translators-11"></span>[`block_translators`](https://reference.langchain.com/python/langchain-core/messages/block_translators)
