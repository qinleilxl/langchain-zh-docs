---
title: parseResult
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/parseResult
descriptionZh: 解析一次 LLM 调用的生成结果。
status: translated
qualifiedName: "@langchain/core/output_parsers/StringOutputParser/parseResult"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L108
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parseResult

> [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser) 的方法。自 v1.4 起提供。

解析一次 LLM 调用的生成结果。

## 签名 {#signature}

```typescript
parseResult(generations: Generation[] | ChatGeneration[], callbacks: Callbacks): Promise<string>
```

子类可以通过覆盖此方法来定义如何解析模型输出。本类继承 `BaseOutputParser` 的实现：读取第一条生成结果的 `text` 并调用 `parse`。

> **源码说明：** 参考页的签名未显示 `callbacks` 的 `?`。同页参数表及固定版本源码均表明该参数可选。

## 参数 {#parameters}

### `generations` {#generations}

类型：[`Generation`](https://reference.langchain.com/javascript/langchain-core/outputs/Generation)`[]` 或 [`ChatGeneration`](https://reference.langchain.com/javascript/langchain-core/outputs/ChatGeneration)`[]`。必填。一次 LLM 调用的生成结果。

### `callbacks` {#callbacks}

类型：[`Callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/Callbacks)。可选。传给解析器的回调。

## 返回值 {#returns}

`Promise<string>`。解析后的文本。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L108)
