---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StructuredOutputParser/constructor
descriptionZh: "创建使用给定模式的结构化输出解析器。"
status: translated
qualifiedName: "@langchain/core/output_parsers/StructuredOutputParser/constructor"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/structured.ts#L47
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`StructuredOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StructuredOutputParser) 的构造函数。自 v1.4 起提供。

## 签名 {#signature}

```typescript
constructor<T extends InteropZodType>(schema: T): StructuredOutputParser<T>
```

## 参数 {#parameters}

### `schema` {#schema}

类型：`T`。必填。输出须匹配的模式。

## 返回值 {#returns}

`StructuredOutputParser<T>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/structured.ts#L47)
