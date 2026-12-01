---
title: BaseDynamicToolInput
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput
descriptionZh: "动态工具与动态结构化工具共用的构造参数。"
status: translated
qualifiedName: "@langchain/core/tools/BaseDynamicToolInput"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L340
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export interface BaseDynamicToolInput extends ToolParams {
  name: string;
  description: string;
  returnDirect?: boolean;
}
```

这是 `DynamicTool` 和 `DynamicStructuredTool` 两个类共用的构造参数接口。

## 基类 {#bases}

- [`ToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams)

## 属性 {#properties}

### `callbacks` {#member-callbacks-0}

类型：`Callbacks`。

运行时调用的回调，可用于跟踪和监控执行过程。

相关类型：[`Callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/Callbacks)。

### `defaultConfig` {#member-defaultConfig-1}

类型：`ToolRunnableConfig<Record<string, any>, any>`。

工具作为 Runnable 运行时使用的默认配置。

相关类型：[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `description` {#member-description-2}

类型：`string`。

说明工具的用途。

### `extras` {#member-extras-3}

类型：`Record<string, unknown>`。

模型服务商专用的额外字段，可省略。

用于传递标准工具字段无法容纳的服务商配置。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `metadata` {#member-metadata-4}

类型：`Record<string, unknown>`。

工具附带的元数据。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `name` {#member-name-5}

类型：`string`。

调用工具时使用的名称。

### `responseFormat` {#member-responseFormat-6}

类型：`string`。

工具的响应格式。

使用 `"content"` 时，将工具输出作为 `ToolMessage` 的内容。使用 `"content_and_artifact"` 时，工具必须返回二元组，分别对应消息内容和产物，即 `[content, artifact]`。

### `returnDirect` {#member-returnDirect-7}

类型：`boolean`。

是否直接返回工具的结果。

设为 `true` 时，智能体调用此工具后应停止继续循环。

### `tags` {#member-tags-8}

类型：`string[]`。

附加给本次运行的标签。

### `verbose` {#member-verbose-9}

类型：`boolean`。

是否显示详细日志。

### `verboseParsingErrors` {#member-verboseParsingErrors-10}

类型：`boolean`。

抛出解析异常时，是否显示完整的错误详情。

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

