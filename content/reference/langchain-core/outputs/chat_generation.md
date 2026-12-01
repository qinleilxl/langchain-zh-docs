---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/outputs/chat_generation"
title: "chat_generation"
qualifiedName: "langchain_core.outputs.chat_generation"
descriptionZh: "聊天模型生成结果的类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/chat_generation.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

聊天模型生成结果的类型。

此模块定义单条聊天生成结果 [`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)、可拼接的生成分块 [`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)，以及合并分块的函数 [`merge_chat_generation_chunks`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/merge_chat_generation_chunks)。生成结果的结构化内容存放在 `message` 字段中。

## 函数 {#functions}

- <span id="member-merge_dicts-0"></span>[`merge_dicts`](https://reference.langchain.com/python/langchain-core/utils/_merge/merge_dicts)：合并多个字典。如果同一键在左侧的值为 `None`，则使用右侧的值。
- <span id="member-merge_chat_generation_chunks-1"></span>[`merge_chat_generation_chunks`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/merge_chat_generation_chunks)：将聊天生成分块列表合并成一个分块。

## 类 {#classes}

- <span id="member-BaseMessage-0"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的抽象基类。聊天模型以消息为输入和输出，例如 `HumanMessage`、`AIMessage` 和 `SystemMessage`。
- <span id="member-BaseMessageChunk-1"></span>[`BaseMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessageChunk)：可与其他消息分块拼接的消息。
- <span id="member-Generation-2"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：文本生成模型的一条输出。
- <span id="member-ChatGeneration-3"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：聊天模型的一条生成结果。
- <span id="member-ChatGenerationChunk-4"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)：聊天模型生成结果的可拼接分块。
