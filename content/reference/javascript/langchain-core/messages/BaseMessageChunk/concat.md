---
title: concat
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/concat
descriptionZh: "规定消息分块的拼接方式。各分块子类实现此抽象方法并返回合并结果。"
status: translated
qualifiedName: "@langchain/core/messages/BaseMessageChunk/concat"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L713
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# concat

> `@langchain/core/messages` 中 [`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk) 的方法。

规定消息分块的拼接方式。各分块子类实现此抽象方法并返回合并结果。

这是抽象方法，具体的分块子类决定如何拼接内容和其他字段。

## 签名 {#signature}

```typescript
concat(chunk: BaseMessageChunk): BaseMessageChunk<TStructure, TRole>
```

## 参数 {#parameters}

### `chunk` {#chunk}

类型：`BaseMessageChunk`。必填。要追加的消息或消息分块。

## 返回值 {#returns}

`BaseMessageChunk<TStructure, TRole>`。合并后的消息分块。

## 相关文档 {#related-docs}

- [ChatOpenAI integration](https://docs.langchain.com/oss/javascript/integrations/chat/openai)
- [ChatOpenRouter integration](https://docs.langchain.com/oss/javascript/integrations/chat/openrouter)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L713)
