---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/chat_history"
title: "chat_history"
qualifiedName: "langchain_core.chat_history"
descriptionZh: "记录聊天中的消息往来。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

聊天消息历史记录保存一场聊天中的消息往来。本模块提供历史记录的抽象接口，以及使用内存列表的实现。两种类型均自 1.6.4 起弃用。

## 类 {#classes}

- <span id="member-BaseChatMessageHistory-3"></span>[`BaseChatMessageHistory`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory)：聊天消息历史记录的抽象基类。
- <span id="member-InMemoryChatMessageHistory-4"></span>[`InMemoryChatMessageHistory`](https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory)：将聊天消息保存在内存列表中。

## 导入的消息类型 {#imported-classes}

- <span id="member-AIMessage-0"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：AI 产生的消息。
- <span id="member-BaseMessage-1"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的基类。
- <span id="member-HumanMessage-2"></span>[`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)：人类用户发出的消息。

## 导入的辅助函数 {#functions}

- <span id="member-deprecated-0"></span>[`deprecated()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：标记弃用的装饰器。
- <span id="member-get_buffer_string-1"></span>[`get_buffer_string()`](https://reference.langchain.com/python/langchain-core/messages/utils/get_buffer_string)：把消息序列渲染为对话文本。
- <span id="member-run_in_executor-2"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行同步函数。
