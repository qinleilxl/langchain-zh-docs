---
title: concat
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/concat
descriptionZh: "将内容追加到当前模型消息分块，返回合并后的新对象。"
status: translated
qualifiedName: "@langchain/core/messages/AIMessageChunk/concat"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/ai.ts#L477
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# concat

> `@langchain/core/messages` 中 [`AIMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk) 的方法。

将内容追加到当前模型消息分块，返回合并后的新对象。

合并内容、响应元数据、工具调用分块和 token 使用量。如果没有可合并的工具调用分块，则合并现成的工具调用。

## 签名 {#signature}

```typescript
concat(chunk: AIMessageChunk<TStructure>): AIMessageChunk<TStructure>
```

## 参数 {#parameters}

### `chunk` {#chunk}

类型：`AIMessageChunk<TStructure>`。必填。要追加的消息或消息分块。

## 返回值 {#returns}

`AIMessageChunk<TStructure>`。合并后的消息分块。

## 相关文档 {#related-docs}

- [ChatOpenAI integration](https://docs.langchain.com/oss/javascript/integrations/chat/openai)
- [ChatOpenRouter integration](https://docs.langchain.com/oss/javascript/integrations/chat/openrouter)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/ai.ts#L477)
