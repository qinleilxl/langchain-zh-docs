---
title: parse
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonOutputParser/parse
descriptionZh: 解析一次 LLM 调用的输出。
status: translated
qualifiedName: "@langchain/core/output_parsers/JsonOutputParser/parse"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/json.ts#L64
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parse

> [`JsonOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonOutputParser) 的方法。自 v1.4 起提供。

解析一次 LLM 调用的输出。

## 签名 {#signature}

```typescript
parse(text: string): Promise<T>
```

## 参数 {#parameters}

### `text` {#text}

类型：`string`。必填。要解析的 LLM 输出。

## 返回值 {#returns}

`Promise<T>`。解析后的结果。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/json.ts#L64)
