---
title: parseResult
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonOutputParser/parseResult
descriptionZh: 解析生成结果，并检查模型是否拒绝回答。
status: translated
qualifiedName: "@langchain/core/output_parsers/JsonOutputParser/parseResult"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/json.ts#L56
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parseResult

> [`JsonOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonOutputParser) 的方法。自 v1.4 起提供。

解析生成结果，并检查模型是否拒绝回答。

## 签名 {#signature}

```typescript
parseResult(generations: Generation[] | ChatGeneration[], callbacks?: Callbacks): Promise<T>
```

> **源码说明：** 原参考页的签名未显示 `callbacks` 的 `?`。同一页的参数表及固定版本源码均表明该参数可选。

## 参数 {#parameters}

### `generations` {#generations}

类型：`Generation[] | ChatGeneration[]`。必填。模型生成结果。此方法检查第一条结果，然后交由基类解析。

### `callbacks` {#callbacks}

类型：`Callbacks`。可选。本次解析的回调配置。

## 返回值 {#returns}

`Promise<T>`。解析后的结果。

## 异常 {#throws}

如果模型拒绝回答，则抛出 `ModelRefusalError`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/json.ts#L56)
