---
title: StructuredToolInterface
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface
descriptionZh: "定义结构化工具的名称、输入模式、调用方法等约定。"
status: translated
qualifiedName: "@langchain/core/tools/StructuredToolInterface"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L229
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export interface StructuredToolInterface<
  SchemaT = ToolInputSchemaBase,
  SchemaInputT = ToolInputSchemaInputType<SchemaT>,
  ToolOutputT = ToolOutputType,
> extends RunnableInterface<
  StructuredToolCallInput<SchemaT, SchemaInputT>,
  ToolOutputT | ToolMessage
> {
  lc_namespace: string[];

  schema: SchemaT;

  invoke<
    TArg extends StructuredToolCallInput<SchemaT, SchemaInputT>,
    TConfig extends ToolRunnableConfig | undefined,
  >(
    arg: TArg,
    configArg?: TConfig
  ): Promise<ToolReturnType<TArg, TConfig, ToolOutputT>>;

  call<
    TArg extends StructuredToolCallInput<SchemaT, SchemaInputT>,
    TConfig extends ToolRunnableConfig | undefined,
  >(
    arg: TArg,
    configArg?: TConfig,
    tags?: string[]
  ): Promise<ToolReturnType<TArg, TConfig, ToolOutputT>>;

  name: string;

  description: string;

  returnDirect: boolean;

  extras?: Record<string, unknown>;
}
```

定义 LangChain 结构化工具接口。

结构化工具用输入模式描述大语言模型在 `ToolCall` 中生成的参数结构。

`SchemaT` 默认为 `ToolInputSchemaBase`，`SchemaInputT` 由输入模式推导，`ToolOutputT` 是工具处理函数的输出类型。

## 基类 {#bases}

- [`RunnableInterface`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface)
- [`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)
- [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)

## 属性 {#properties}

### `description` {#member-description-0}

类型：`string`。

工具用途说明。

### `extras` {#member-extras-1}

类型：`Record<string, unknown>`。

模型服务商专用的额外字段，可省略。

用于传递标准工具字段无法容纳的服务商配置。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `lc_namespace` {#member-lc_namespace-2}

类型：`string[]`。

用于定位和序列化该类的命名空间。

### `lc_serializable` {#member-lc_serializable-3}

类型：`boolean`。

标记此对象是否支持 LangChain 序列化。

### `name` {#member-name-4}

类型：`string`。

工具的名称。

### `returnDirect` {#member-returnDirect-5}

类型：`boolean`。

是否直接返回工具的结果。

设为 `true` 时，智能体调用此工具后应停止继续循环。

### `schema` {#member-schema-6}

类型：`SchemaT`。

用于描述工具参数的 Zod 模式。

### `lc_id` {#member-lc_id-7}

类型：`string[]`。

序列化时用于标识对象的路径。

## 方法 {#methods}

### [`batch`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/batch) {#member-batch-0}

返回类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT[]>`。

按输入列表批量调用工具。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/getName) {#member-getName-1}

返回类型：`string`。

返回此 Runnable 的名称，可为名称附加后缀。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/invoke) {#member-invoke-2}

返回类型：`Promise<ToolReturnType<TArg, TConfig, ToolOutputT>>`。

按传入的参数和配置调用工具。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/stream) {#member-stream-3}

返回类型：`Promise<IterableReadableStreamInterface<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>>`。

以可迭代的可读流返回工具输出。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/transform) {#member-transform-4}

返回类型：`AsyncGenerator<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

将异步输入流转换成工具输出流。

### [`call`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/call) {#member-call-5}

返回类型：`Promise<ToolReturnType<TArg, TConfig, ToolOutputT>>`。

使用参数调用工具。此方法已弃用，请改用 `invoke()`。

## 继承自 `RunnableInterface` 的成员

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/lc_serializable) {#inherited-RunnableInterface-lc_serializable-0}

类型：`boolean`。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/lc_id) {#inherited-RunnableInterface-lc_id-1}

类型：`string[]`。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/batch) {#inherited-RunnableInterface-batch-0}

类型：`Promise<RunOutput[]>`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/getName) {#inherited-RunnableInterface-getName-1}

类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/invoke) {#inherited-RunnableInterface-invoke-2}

类型：`Promise<RunOutput>`。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/stream) {#inherited-RunnableInterface-stream-3}

类型：`Promise<IterableReadableStreamInterface<RunOutput>>`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/transform) {#inherited-RunnableInterface-transform-4}

类型：`AsyncGenerator<RunOutput>`。

## 继承自 `SerializableInterface` 的成员

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializableInterface/lc_id) {#inherited-SerializableInterface-lc_id-0}

类型：`string[]`。

