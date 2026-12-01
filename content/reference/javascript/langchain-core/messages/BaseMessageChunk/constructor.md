---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/constructor
descriptionZh: "抽象消息分块沿用 BaseMessage 的构造参数。可以传入内容，或包含消息字段的对象；不能直接实例化此抽象类。"
status: translated
qualifiedName: "@langchain/core/messages/BaseMessageChunk/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L276
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk) 的构造函数。

抽象消息分块沿用 `BaseMessage` 的构造参数。可以传入内容，或包含消息字段的对象；不能直接实例化此抽象类。

## 签名 {#signature}

```typescript
constructor(
  arg:
    | $InferMessageContent<TStructure, TRole>
    | BaseMessageFields<TStructure, TRole>
)
```

## 参数 {#parameters}

### `arg` {#arg}

类型：`$InferMessageContent<TStructure, TRole> | BaseMessageFields<TStructure, TRole>`。必填。消息内容或包含消息字段的对象。

## 返回值 {#returns}

`BaseMessageChunk<TStructure, TRole>`。抽象类的构造函数由具体子类调用。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L276)
