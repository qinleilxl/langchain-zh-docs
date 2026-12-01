---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/constructor
descriptionZh: 构造一个将模型输出解析为字符串的解析器。
status: translated
qualifiedName: "@langchain/core/output_parsers/StringOutputParser/constructor"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L165
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser) 的构造函数。自 v1.4 起提供。

构造一个将模型输出解析为字符串的解析器。

## 签名 {#signature}

```typescript
constructor(kwargs: SerializedFields, _args: never[]): StringOutputParser
```

> **源码说明：** 此类继承 `Serializable` 的构造函数。参考页的签名未标出 `kwargs` 为可选，也未显示剩余参数 `..._args` 的省略号。固定版本源码中的声明是 `constructor(kwargs?: SerializedFields, ..._args: never[])`，因此可直接调用 `new StringOutputParser()`。

## 参数 {#parameters}

### `kwargs` {#kwargs}

类型：`SerializedFields`。可选。传给基类的序列化字段；省略时使用空对象。

### `_args` {#_args}

类型：`never[]`。这是基类的剩余参数，正常使用时不传入。

## 返回值 {#returns}

`StringOutputParser` 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L165)
