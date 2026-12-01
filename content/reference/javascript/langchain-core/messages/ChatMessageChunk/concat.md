---
title: concat
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageChunk/concat
descriptionZh: "将内容追加到当前聊天消息分块，返回合并后的新对象。"
status: translated
qualifiedName: "@langchain/core/messages/ChatMessageChunk/concat"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/chat.ts#L109
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# concat

> `@langchain/core/messages` 中 [`ChatMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageChunk) 的方法。

将内容追加到当前聊天消息分块，返回合并后的新对象。

保留当前分块的自定义角色名称，并合并消息内容和附加数据。

## 签名 {#signature}

```typescript
concat(chunk: ChatMessageChunk<TStructure>): ChatMessageChunk<TStructure>
```

## 参数 {#parameters}

### `chunk` {#chunk}

类型：`ChatMessageChunk<TStructure>`。必填。要追加的消息或消息分块。

## 返回值 {#returns}

`ChatMessageChunk<TStructure>`。合并后的消息分块。

## 相关文档 {#related-docs}

- [ChatOpenAI integration](https://docs.langchain.com/oss/javascript/integrations/chat/openai)
- [ChatOpenRouter integration](https://docs.langchain.com/oss/javascript/integrations/chat/openrouter)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/chat.ts#L109)
