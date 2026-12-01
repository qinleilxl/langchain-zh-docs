---
title: chat_history
kind: module
source: https://reference.langchain.com/javascript/langchain-core/chat_history
descriptionZh: "聊天消息历史的抽象接口、列表基类和内存实现。"
status: translated
qualifiedName: "@langchain/core/chat_history"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/chat_history.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

这个模块统一定义聊天消息历史的读写方式。自定义后端实现 `getMessages()` 和 `addMessage()`；需要持久化时，可覆盖 `addMessages(messages)` 以批量写入，避免对存储后端逐条往返。默认实现按顺序调用 `addMessage()`。

列表基类的 `addUserMessage(text)` 和 `addAIMessage(text)` 会将字符串分别包装成 `HumanMessage` 和 `AIMessage`。内存实现不会把历史写入外部存储。

## 导入 {#signature}

```typescript
import { InMemoryChatMessageHistory, BaseListChatMessageHistory } from "@langchain/core/chat_history";
```

## 类 {#classes}

### [`BaseChatMessageHistory`](https://reference.langchain.com/javascript/langchain-core/chat_history/BaseChatMessageHistory) {#member-BaseChatMessageHistory-0}

聊天消息历史的抽象基类，规定读取、写入和清除操作，并提供默认的批量添加方法。

### [`BaseListChatMessageHistory`](https://reference.langchain.com/javascript/langchain-core/chat_history/BaseListChatMessageHistory) {#member-BaseListChatMessageHistory-1}

列表式历史的基类，提供从字符串添加用户消息和模型消息的便捷方法。子类应实现存储操作；基类的 `clear()` 会抛出未实现错误。

### [`InMemoryChatMessageHistory`](https://reference.langchain.com/javascript/langchain-core/chat_history/InMemoryChatMessageHistory) {#member-InMemoryChatMessageHistory-2}

在当前实例的内存中保存聊天消息。构造函数可以接收初始消息列表，实例支持追加、读取和清空历史。
