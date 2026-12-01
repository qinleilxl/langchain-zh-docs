---
title: parsePartialResult
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/parsePartialResult
descriptionZh: "解析生成结果中的 XML。"
status: translated
qualifiedName: "@langchain/core/output_parsers/XMLOutputParser/parsePartialResult"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/xml.ts#L68
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parsePartialResult

> [`XMLOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser) 的方法。自 v1.4 起提供。

## 签名 {#signature}

```typescript
parsePartialResult(generations: Generation[] | ChatGeneration[]): Promise<XMLResult | undefined>
```

## 参数 {#parameters}

### `generations` {#generations}

类型：`Generation[] | ChatGeneration[]`。必填。模型的生成结果。

## 返回值 {#returns}

`Promise<XMLResult | undefined>`

## 实现说明

按固定版本源码，函数把第一项的 `text` 交给 [`parseXMLMarkdown`](https://reference.langchain.com/javascript/langchain-core/output_parsers/parseXMLMarkdown)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/xml.ts#L68)
