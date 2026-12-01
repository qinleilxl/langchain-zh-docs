---
title: parsePartialResult
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonOutputParser/parsePartialResult
descriptionZh: 尝试解析第一条生成结果的文本，包括尚未接收完整的 JSON。
status: translated
qualifiedName: "@langchain/core/output_parsers/JsonOutputParser/parsePartialResult"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/json.ts#L47
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parsePartialResult

> [`JsonOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonOutputParser) 的方法。自 v1.4 起提供。

尝试解析第一条生成结果的文本，包括尚未接收完整的 JSON。

## 签名 {#signature}

```typescript
parsePartialResult(generations: Generation[] | ChatGeneration[]): Promise<T | undefined>
```

## 参数 {#parameters}

### `generations` {#generations}

类型：`Generation[] | ChatGeneration[]`。必填。模型生成结果；此方法读取第一条结果的 `text`。

## 返回值 {#returns}

`Promise<T | undefined>`。类型允许返回解析后的值或 `undefined`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/json.ts#L47)
