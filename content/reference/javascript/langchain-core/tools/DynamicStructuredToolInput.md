---
title: DynamicStructuredToolInput
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput
descriptionZh: "动态结构化工具的构造参数，包括处理函数和输入模式。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredToolInput"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L377
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export interface DynamicStructuredToolInput<
  SchemaT = ToolInputSchemaBase,
  SchemaOutputT = ToolInputSchemaOutputType<SchemaT>,
  ToolOutputT = ToolOutputType,
  ToolEventT = ToolEventType,
> extends BaseDynamicToolInput {
  func: (
    input: SchemaOutputT,
    runManager?: CallbackManagerForToolRun,
    config?: RunnableConfig
  ) => Promise<ToolOutputT> | AsyncGenerator<ToolEventT, ToolOutputT>;
  schema: SchemaT;
}
```

`DynamicStructuredTool` 类接收的构造参数。

`SchemaT` 描述输入模式，`SchemaOutputT` 是应用模式后交给处理函数的输入类型；`ToolOutputT` 和 `ToolEventT` 分别描述最终输出和异步生成器产生的事件。

## 基类 {#bases}

- [`BaseDynamicToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput)

## 属性 {#properties}

### [`callbacks`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/callbacks) {#member-callbacks-0}

类型：`Callbacks`。

运行时调用的回调，可用于跟踪和监控执行过程。

相关类型：[`Callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/Callbacks)。

### [`defaultConfig`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/defaultConfig) {#member-defaultConfig-1}

类型：`ToolRunnableConfig<Record<string, any>, any>`。

工具作为 Runnable 运行时使用的默认配置。

相关类型：[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### [`description`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/description) {#member-description-2}

类型：`string`。

说明工具的用途。

### [`extras`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/extras) {#member-extras-3}

类型：`Record<string, unknown>`。

模型服务商专用的额外字段，可省略。

用于传递标准工具字段无法容纳的服务商配置。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### [`func`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/func) {#member-func-4}

类型：`(input: SchemaOutputT, runManager?: CallbackManagerForToolRun, config?: RunnableConfig<Record<string, any>>) => Promise<ToolOutputT> | AsyncGenerator<ToolEventT, ToolOutputT, any>`。

调用工具时实际执行的处理函数。

相关类型：[`CallbackManagerForToolRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForToolRun)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)。

### [`metadata`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/metadata) {#member-metadata-5}

类型：`Record<string, unknown>`。

工具附带的元数据。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### [`name`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/name) {#member-name-6}

类型：`string`。

调用工具时使用的名称。

### [`responseFormat`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/responseFormat) {#member-responseFormat-7}

类型：`string`。

工具的响应格式。

使用 `"content"` 时，将工具输出作为 `ToolMessage` 的内容。使用 `"content_and_artifact"` 时，工具必须返回二元组，分别对应消息内容和产物，即 `[content, artifact]`。

### [`returnDirect`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/returnDirect) {#member-returnDirect-8}

类型：`boolean`。

是否直接返回工具的结果。

设为 `true` 时，智能体调用此工具后应停止继续循环。

### [`schema`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/schema) {#member-schema-9}

类型：`SchemaT`。

定义工具输入结构的模式。

### [`tags`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/tags) {#member-tags-10}

类型：`string[]`。

附加给本次运行的标签。

### [`verbose`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/verbose) {#member-verbose-11}

类型：`boolean`。

是否显示详细日志。

### [`verboseParsingErrors`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/verboseParsingErrors) {#member-verboseParsingErrors-12}

类型：`boolean`。

抛出解析异常时，是否显示完整的错误详情。

## 继承自 `BaseDynamicToolInput` 的成员

### [`callbacks`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/callbacks) {#inherited-BaseDynamicToolInput-callbacks-0}

类型：`Callbacks`。

### [`defaultConfig`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/defaultConfig) {#inherited-BaseDynamicToolInput-defaultConfig-1}

类型：`ToolRunnableConfig<Record<string, any>, any>`。

### [`description`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/description) {#inherited-BaseDynamicToolInput-description-2}

类型：`string`。

### [`extras`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/extras) {#inherited-BaseDynamicToolInput-extras-3}

类型：`Record<string, unknown>`。

### [`metadata`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/metadata) {#inherited-BaseDynamicToolInput-metadata-4}

类型：`Record<string, unknown>`。

### [`name`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/name) {#inherited-BaseDynamicToolInput-name-5}

类型：`string`。

### [`responseFormat`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/responseFormat) {#inherited-BaseDynamicToolInput-responseFormat-6}

类型：`string`。

### [`returnDirect`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/returnDirect) {#inherited-BaseDynamicToolInput-returnDirect-7}

类型：`boolean`。

### [`tags`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/tags) {#inherited-BaseDynamicToolInput-tags-8}

类型：`string[]`。

### [`verbose`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/verbose) {#inherited-BaseDynamicToolInput-verbose-9}

类型：`boolean`。

### [`verboseParsingErrors`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput/verboseParsingErrors) {#inherited-BaseDynamicToolInput-verboseParsingErrors-10}

类型：`boolean`。

## 继承自 `ToolParams` 的成员

### [`callbacks`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams/callbacks) {#inherited-ToolParams-callbacks-0}

类型：`Callbacks`。

### [`defaultConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams/defaultConfig) {#inherited-ToolParams-defaultConfig-1}

类型：`ToolRunnableConfig<Record<string, any>, any>`。

### [`extras`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams/extras) {#inherited-ToolParams-extras-2}

类型：`Record<string, unknown>`。

### [`metadata`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams/metadata) {#inherited-ToolParams-metadata-3}

类型：`Record<string, unknown>`。

### [`responseFormat`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams/responseFormat) {#inherited-ToolParams-responseFormat-4}

类型：`string`。

### [`tags`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams/tags) {#inherited-ToolParams-tags-5}

类型：`string[]`。

### [`verbose`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams/verbose) {#inherited-ToolParams-verbose-6}

类型：`boolean`。

### [`verboseParsingErrors`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams/verboseParsingErrors) {#inherited-ToolParams-verboseParsingErrors-7}

类型：`boolean`。

## 继承自 `BaseLangChainParams` 的成员

### [`callbacks`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/callbacks) {#inherited-BaseLangChainParams-callbacks-0}

类型：`Callbacks`。

### [`metadata`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/metadata) {#inherited-BaseLangChainParams-metadata-1}

类型：`Record<string, unknown>`。

### [`tags`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/tags) {#inherited-BaseLangChainParams-tags-2}

类型：`string[]`。

### [`verbose`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/verbose) {#inherited-BaseLangChainParams-verbose-3}

类型：`boolean`。

