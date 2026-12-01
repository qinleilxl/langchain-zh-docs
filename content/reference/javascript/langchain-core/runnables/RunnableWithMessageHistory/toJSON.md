---
title: "toJSON"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/toJSON
descriptionZh: "生成 LangChain 使用的序列化对象。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/toJSON"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L177
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# toJSON

> `@langchain/core/runnables` 中 [`RunnableWithMessageHistory`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory) 的方法。自 v1.4 起提供。

生成 LangChain 使用的序列化对象。

启用序列化且构造参数符合要求时，返回包含类标识符和构造参数的对象。序列化过程会合并额外属性、应用字段别名，并将配置为密钥的值替换为密钥引用。

如果实例未启用序列化，或构造参数不受支持，则返回 `toJSONNotImplemented()` 生成的标记对象。

## 签名 {#signature}

```typescript
toJSON(): Serialized
```

## 返回值 {#returns}

[`Serialized`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serialized)。返回一个 JavaScript 对象，而不是 JSON 字符串。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L177)
