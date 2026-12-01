---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessage/constructor
descriptionZh: "传入带有函数名称 name 和消息内容的字段对象，构造一条函数消息。"
status: translated
qualifiedName: "@langchain/core/messages/FunctionMessage/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/function.ts#L34
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`FunctionMessage`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessage) 的构造函数。

传入带有函数名称 `name` 和消息内容的字段对象，构造一条函数消息。

传入函数消息字段对象，其中包含函数名称和内容。

## 签名 {#signature}

```typescript
constructor(fields: FunctionMessageFields<TStructure>)
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`FunctionMessageFields<TStructure>`。必填。函数消息字段对象。

## 返回值 {#returns}

`FunctionMessage<TStructure>`。构造一个函数消息实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/function.ts#L34)
