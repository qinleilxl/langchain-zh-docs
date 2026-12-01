---
title: ToolParams
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/tools/ToolParams
descriptionZh: "创建工具时可指定的通用参数。"
status: translated
qualifiedName: "@langchain/core/tools/ToolParams"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L86
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export interface ToolParams extends BaseLangChainParams {
  responseFormat?: ResponseFormat;
  defaultConfig?: ToolRunnableConfig;
  verboseParsingErrors?: boolean;
  metadata?: Record<string, unknown>;
  extras?: Record<string, unknown>;
}
```

各工具类通用的构造参数。

`responseFormat` 默认是 `"content"`；`verboseParsingErrors` 默认是 `false`。也可以设置默认 Runnable 配置、工具元数据及服务商专用字段。

## 基类 {#bases}

- [`BaseLangChainParams`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams)

## 属性 {#properties}

### `callbacks` {#member-callbacks-0}

类型：`Callbacks`。

运行时调用的回调，可用于跟踪和监控执行过程。

相关类型：[`Callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/Callbacks)。

### `defaultConfig` {#member-defaultConfig-1}

类型：`ToolRunnableConfig<Record<string, any>, any>`。

工具作为 Runnable 运行时使用的默认配置。

相关类型：[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `extras` {#member-extras-2}

类型：`Record<string, unknown>`。

模型服务商专用的额外字段，可省略。

用于传递标准工具字段无法容纳的服务商配置。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `metadata` {#member-metadata-3}

类型：`Record<string, unknown>`。

工具附带的元数据。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `responseFormat` {#member-responseFormat-4}

类型：`string`。

工具的响应格式。

使用 `"content"` 时，将工具输出作为 `ToolMessage` 的内容。使用 `"content_and_artifact"` 时，工具必须返回二元组，分别对应消息内容和产物，即 `[content, artifact]`。

### `tags` {#member-tags-5}

类型：`string[]`。

附加给本次运行的标签。

### `verbose` {#member-verbose-6}

类型：`boolean`。

是否显示详细日志。

### `verboseParsingErrors` {#member-verboseParsingErrors-7}

类型：`boolean`。

抛出解析异常时，是否显示完整的错误详情。

## 继承自 `BaseLangChainParams` 的成员

### [`callbacks`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/callbacks) {#inherited-BaseLangChainParams-callbacks-0}

类型：`Callbacks`。

### [`metadata`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/metadata) {#inherited-BaseLangChainParams-metadata-1}

类型：`Record<string, unknown>`。

### [`tags`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/tags) {#inherited-BaseLangChainParams-tags-2}

类型：`string[]`。

### [`verbose`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/verbose) {#inherited-BaseLangChainParams-verbose-3}

类型：`boolean`。

