---
title: parse
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StructuredOutputParser/parse
descriptionZh: "按模式解析给定文本。"
status: translated
qualifiedName: "@langchain/core/output_parsers/StructuredOutputParser/parse"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/structured.ts#L121
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parse

> [`StructuredOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StructuredOutputParser) 的方法。自 v1.4 起提供。

按模式解析给定文本。

## 签名 {#signature}

```typescript
parse(text: string): Promise<InferInteropZodOutput<T>>
```

## 参数 {#parameters}

### `text` {#text}

类型：`string`。必填。要解析的文本。

## 返回值 {#returns}

`Promise<InferInteropZodOutput<T>>`。解析后的输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/structured.ts#L121)
