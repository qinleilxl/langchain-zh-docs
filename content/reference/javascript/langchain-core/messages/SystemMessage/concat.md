---
title: concat
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/SystemMessage/concat
descriptionZh: "将内容追加到当前系统消息，返回合并后的新对象。"
status: translated
qualifiedName: "@langchain/core/messages/SystemMessage/concat"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/system.ts#L40
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# concat

> `@langchain/core/messages` 中 [`SystemMessage`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessage) 的方法。

将内容追加到当前系统消息，返回合并后的新对象。

传入字符串时将它拼接到当前内容；传入另一条系统消息时，也会合并两条消息的附加参数与响应元数据。两条消息都有 ID 或参与者名称时保留当前消息的值。

## 签名 {#signature}

```typescript
concat(chunk: string | SystemMessage): SystemMessage<TStructure>
```

## 参数 {#parameters}

### `chunk` {#chunk}

类型：`string | SystemMessage`。必填。要拼接的字符串或另一条系统消息。

## 返回值 {#returns}

`SystemMessage<TStructure>`。合并后的消息，调用方不需要修改原消息。

## 相关文档 {#related-docs}

- [ChatOpenAI integration](https://docs.langchain.com/oss/javascript/integrations/chat/openai)
- [ChatOpenRouter integration](https://docs.langchain.com/oss/javascript/integrations/chat/openrouter)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/system.ts#L40)
