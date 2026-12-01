---
title: assembleStructuredOutputPipeline
kind: function
source: https://reference.langchain.com/javascript/langchain-core/language_models/structured_output/assembleStructuredOutputPipeline
descriptionZh: "将大语言模型与输出解析器串联，可选择同时保留原始响应。"
status: translated
qualifiedName: "@langchain/core/language_models/structured_output/assembleStructuredOutputPipeline"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/structured_output.ts#L100
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# assembleStructuredOutputPipeline

> `@langchain/core/language_models/structured_output` 中的函数。自 v1.4 起提供。

将大语言模型与输出解析器串联。可选择包装结果，同时返回原始模型响应与解析后的输出。

当 `includeRaw` 为 `true` 时，返回 `{ raw: BaseMessage, parsed: RunOutput }`。如果解析失败，`parsed` 回退为 `null`。

## 签名 {#signature}

```typescript
assembleStructuredOutputPipeline<
  RunOutput extends Record<string, any> = Record<string, any>
>(
  llm: Runnable<BaseLanguageModelInput>,
  outputParser: Runnable<any, RunOutput>,
  includeRaw: boolean,
  runName: string
): Runnable<BaseLanguageModelInput, RunOutput, RunnableConfig<Record<string, any>>> | Runnable<BaseLanguageModelInput, __type, RunnableConfig<Record<string, any>>>
```

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)、[`BaseLanguageModelInput`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelInput)。

## 参数 {#parameters}

### `llm` {#llm}

类型：`Runnable<BaseLanguageModelInput>`。必填。

相关类型：[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)、[`BaseLanguageModelInput`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelInput)。

### `outputParser` {#outputParser}

类型：`Runnable<any, RunOutput>`。必填。

相关类型：[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

### `includeRaw` {#includeRaw}

类型：`boolean`。可选。

### `runName` {#runName}

类型：`string`。可选。

## 返回值 {#returns}

`Runnable<BaseLanguageModelInput, RunOutput, RunnableConfig<Record<string, any>>> | Runnable<BaseLanguageModelInput, __type, RunnableConfig<Record<string, any>>>`。

官方签名中的 `__type` 对应源码中的 `{ raw: BaseMessage; parsed: RunOutput }`。

固定版本的源码用 `?` 标记可选参数 `includeRaw`、`runName`；上面的签名保留官方页面的显示形式。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/structured_output.ts#L100)
