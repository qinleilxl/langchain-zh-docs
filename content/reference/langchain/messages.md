---
source: https://reference.langchain.com/python/langchain/messages
title: 消息
kind: module
descriptionZh: 查阅聊天消息、工具调用、流式消息分块、内容块、词元用量和消息裁剪的 Python API。
sourceDate: 2026-11-14
status: translated
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

<!-- reference-category -->

本页提供**消息的 API 参考**。概念、教程和用法示例请参阅[消息指南](/docs/messages/)。

## 类 {#section-classes}

- [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：聊天模型收到提示后返回的消息，包含模型的原始输出以及工具调用、用量等标准化字段。
- [`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk)：聊天模型在流式输出中逐段返回的消息分块。
- [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)：由用户发给模型的消息。
- [`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage)：用于设定模型行为的消息，通常放在输入消息序列的开头。
- [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)：把工具执行结果传回模型。结果通常放在 `content` 字段，`tool_call_id` 将结果与对应的工具调用关联。
- [`ToolCall`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall)：模型发出的工具调用请求。
- [`InvalidToolCall`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall)：表示模型生成的无效工具调用，通过 `error` 字段报告错误，例如参数不是合法的 JSON。
- [`ToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCallChunk)：流式输出中的工具调用分块。只有两个分块的 `index` 相同且都不是 `None` 时才会合并；合并时会拼接字符串属性。
- [`ServerToolCall`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCall)：在提供商服务器端执行的工具调用，例如代码执行或网页搜索。
- [`ServerToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk)：流式输出中的服务端工具调用分块。
- [`ServerToolResult`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult)：服务端工具调用的结果。
- [`TextContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/TextContentBlock)：大语言模型输出的文本块，通常承载消息的主要文本；也可用 `create_text_block` 创建。
- [`Citation`](https://reference.langchain.com/python/langchain-core/messages/content/Citation)：引用文档内容的注释。起止索引指向模型的响应文本中的位置。
- [`NonStandardAnnotation`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardAnnotation)：特定提供商使用的注释格式。
- [`ReasoningContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ReasoningContentBlock)：承载大语言模型的推理输出，也可通过 `create_reasoning_block` 创建。
- [`ImageContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ImageContentBlock)：承载图像数据，也可通过 `create_image_block` 创建。
- [`VideoContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock)：承载视频数据，也可通过 `create_video_block` 创建。
- [`AudioContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/AudioContentBlock)：承载音频数据，也可通过 `create_audio_block` 创建。
- [`PlainTextContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock)：承载纯文本数据，例如 `.txt` 或 `.md` 文件内容。与 `langchain-core<1.0.0` 中的同名类型相比，数据结构已有变化。
- [`FileContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock)：承载不属于其他多模态内容块的文件数据，例如 PDF 或 Word 文档。
- [`NonStandardContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardContentBlock)：保留尚无标准内容块类型可表示的提供商特有数据。
- [`UsageMetadata`](https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata)：以跨模型通用的格式表示消息的用量信息，例如词元数。
- [`InputTokenDetails`](https://reference.langchain.com/python/langchain-core/messages/ai/InputTokenDetails)：输入词元的分类统计。无需包含所有字段，各项之和也无需等于输入词元总数。
- [`OutputTokenDetails`](https://reference.langchain.com/python/langchain-core/messages/ai/OutputTokenDetails)：输出词元的分类统计。无需包含所有字段，各项之和也无需等于输出词元总数。

## 函数 {#section-functions}

- [`trim_messages`](https://reference.langchain.com/python/langchain-core/messages/utils/trim_messages)：按指定的词元数或消息数裁剪聊天历史。裁剪后的历史如果要直接交回聊天模型，需要满足该模型对消息顺序的要求。

## 类型 {#section-types}

- [`MessageLikeRepresentation`](https://reference.langchain.com/python/langchain-core/messages/utils/MessageLikeRepresentation)：表示消息的多种可接受写法。
- [`ContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ContentBlock)：所有已定义内容块类型及其别名的联合类型。
- [`Annotation`](https://reference.langchain.com/python/langchain-core/messages/content/Annotation)：所有已定义注释类型及其别名的联合类型。
- [`DataContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/DataContentBlock)：所有已定义多模态数据内容块类型及其别名的联合类型。

## 常量 {#section-constants}

- [`AnyMessage`](https://reference.langchain.com/python/langchain-core/messages/utils/AnyMessage)：包含任一已定义消息或消息分块的类型。
