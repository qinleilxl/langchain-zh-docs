---
title: concat
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk/concat
descriptionZh: "将内容追加到当前函数消息分块，返回合并后的新对象。"
status: translated
qualifiedName: "@langchain/core/messages/FunctionMessageChunk/concat"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/function.ts#L61
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# concat

> `@langchain/core/messages` 中 [`FunctionMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk) 的方法。

将内容追加到当前函数消息分块，返回合并后的新对象。

合并内容与附加字段，并保留函数名称。

## 签名 {#signature}

```typescript
concat(chunk: FunctionMessageChunk<TStructure>): FunctionMessageChunk<TStructure>
```

## 参数 {#parameters}

### `chunk` {#chunk}

类型：`FunctionMessageChunk<TStructure>`。必填。要追加的消息或消息分块。

## 返回值 {#returns}

`FunctionMessageChunk<TStructure>`。合并后的消息分块。

## 相关文档 {#related-docs}

- [ChatOpenAI integration](https://docs.langchain.com/oss/javascript/integrations/chat/openai)
- [ChatOpenRouter integration](https://docs.langchain.com/oss/javascript/integrations/chat/openrouter)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/function.ts#L61)
