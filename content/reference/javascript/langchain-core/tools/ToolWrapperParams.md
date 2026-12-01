---
title: ToolWrapperParams
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams
descriptionZh: "交给 tool() 的工具名称、说明、输入模式和调用选项。"
status: translated
qualifiedName: "@langchain/core/tools/ToolWrapperParams"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L596
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export interface ToolWrapperParams<
  RunInput = ToolInputSchemaBase | undefined,
  NameT extends string = string,
> extends ToolParams {
  name: NameT;
  description?: string;
  schema?: RunInput;
  responseFormat?: ResponseFormat;
  returnDirect?: boolean;
}
```

`tool()` 的工具定义参数。输入模式可以使用 Zod 或 JSON Schema；两者都支持输入验证。

不指定 `description` 时，`tool()` 优先使用模式上的说明，最后才使用 `${fields.name} tool`。不指定 `schema` 时，工具采用字符串输入。

## 基类 {#bases}

- [`ToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams)

## 属性 {#properties}

### [`callbacks`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/callbacks) {#member-callbacks-0}

类型：`Callbacks`。

运行时调用的回调，可用于跟踪和监控执行过程。

相关类型：[`Callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/Callbacks)。

### [`defaultConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/defaultConfig) {#member-defaultConfig-1}

类型：`ToolRunnableConfig<Record<string, any>, any>`。

工具作为 Runnable 运行时使用的默认配置。

相关类型：[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### [`description`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/description) {#member-description-2}

类型：`string`。

工具说明。

### [`extras`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/extras) {#member-extras-3}

类型：`Record<string, unknown>`。

模型服务商专用的额外字段，可省略。

用于传递标准工具字段无法容纳的服务商配置。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### [`metadata`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/metadata) {#member-metadata-4}

类型：`Record<string, unknown>`。

工具附带的元数据。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### [`name`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/name) {#member-name-5}

类型：`NameT`。

工具名称。与大语言模型一同使用时，此值作为工具名传给模型。

### [`responseFormat`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/responseFormat) {#member-responseFormat-6}

类型：`string`。

工具的响应格式。

使用 `"content"` 时，将工具输出作为 `ToolMessage` 的内容。使用 `"content_and_artifact"` 时，工具必须返回二元组，分别对应消息内容和产物，即 `[content, artifact]`。

### [`returnDirect`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/returnDirect) {#member-returnDirect-7}

类型：`boolean`。

是否直接返回工具的结果。

设为 `true` 时，智能体调用此工具后应停止继续循环。

### [`schema`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/schema) {#member-schema-8}

类型：`RunInput`。

定义工具输入结构的模式。与大语言模型一同使用时，此模式会交给模型，供它生成工具参数。

### [`tags`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/tags) {#member-tags-9}

类型：`string[]`。

附加给本次运行的标签。

### [`verbose`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/verbose) {#member-verbose-10}

类型：`boolean`。

是否显示详细日志。

### [`verboseParsingErrors`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams/verboseParsingErrors) {#member-verboseParsingErrors-11}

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

