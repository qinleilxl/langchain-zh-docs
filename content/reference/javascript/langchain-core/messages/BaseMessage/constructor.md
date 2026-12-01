---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/constructor
descriptionZh: "这是抽象类的构造函数，供子类使用。可传入消息内容，或传入包含内容、参与者名称、ID 和元数据等字段的对象。未指定 content 时，可以用 contentBlocks 提供标准内容块。"
status: translated
qualifiedName: "@langchain/core/messages/BaseMessage/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L276
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage) 的构造函数。

这是抽象类的构造函数，供子类使用。可传入消息内容，或传入包含内容、参与者名称、ID 和元数据等字段的对象。未指定 `content` 时，可以用 `contentBlocks` 提供标准内容块。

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

`BaseMessage<TStructure, TRole>`。抽象类的构造函数由具体子类调用。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L276)
