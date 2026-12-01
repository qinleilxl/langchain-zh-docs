---
title: parseResultWithPrompt
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/parseResultWithPrompt
descriptionZh: 结合给定提示词解析一次 LLM 调用的生成结果。
status: translated
qualifiedName: "@langchain/core/output_parsers/StringOutputParser/parseResultWithPrompt"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L44
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parseResultWithPrompt

> [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser) 的方法。自 v1.4 起提供。

结合给定提示词解析一次 LLM 调用的生成结果。

## 签名 {#signature}

```typescript
parseResultWithPrompt(
  generations: Generation[] | ChatGeneration[],
  _prompt: BasePromptValueInterface,
  callbacks: Callbacks
): Promise<string>
```

默认实现直接调用 `parseResult`，不会读取提示词。

> **源码说明：** 参考页的签名未显示 `callbacks` 的 `?`。同页参数表及固定版本源码均表明该参数可选。

## 参数 {#parameters}

### `generations` {#generations}

类型：[`Generation`](https://reference.langchain.com/javascript/langchain-core/outputs/Generation)`[]` 或 [`ChatGeneration`](https://reference.langchain.com/javascript/langchain-core/outputs/ChatGeneration)`[]`。必填。一次 LLM 调用的生成结果。

### `_prompt` {#_prompt}

类型：[`BasePromptValueInterface`](https://reference.langchain.com/javascript/langchain-core/prompt_values/BasePromptValueInterface)。必填。调用 LLM 时使用的提示词。

### `callbacks` {#callbacks}

类型：[`Callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/Callbacks)。可选。传给解析器的回调。

## 返回值 {#returns}

`Promise<string>`。解析后的文本。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L44)
