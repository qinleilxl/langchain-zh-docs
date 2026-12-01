---
title: withStructuredOutput
kind: method
source: https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/withStructuredOutput
descriptionZh: "为聊天模型设置结构化输出，以指定模式生成结果。"
status: translated
qualifiedName: "@langchain/core/language_models/chat_models/BaseChatModel/withStructuredOutput"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/chat_models.ts#L1211
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# withStructuredOutput

> `@langchain/core/language_models/chat_models` 中 [`BaseChatModel`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel) 的方法。自 v1.4 起提供。

为聊天模型设置结构化输出，以指定模式生成结果。

## 签名 {#signature}

```typescript
withStructuredOutput<
  RunOutput extends Record<string, any> = Record<string, any>
>(
  outputSchema: SerializableSchema<RunOutput>,
  config: StructuredOutputMethodOptions<false>
): Runnable<BaseLanguageModelInput, RunOutput>
```

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`SerializableSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/SerializableSchema)、[`StructuredOutputMethodOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputMethodOptions)、[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)、[`BaseLanguageModelInput`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelInput)。

## 参数 {#parameters}

### `outputSchema` {#outputSchema}

类型：`SerializableSchema<RunOutput>`。必填。

相关类型：[`SerializableSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/SerializableSchema)。

### `config` {#config}

类型：`StructuredOutputMethodOptions<false>`。可选。

相关类型：[`StructuredOutputMethodOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputMethodOptions)。

## 返回值 {#returns}

`Runnable<BaseLanguageModelInput, RunOutput>`。

固定版本的源码用 `?` 标记可选参数 `config`；上面的签名保留官方页面的显示形式。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/chat_models.ts#L1211)
