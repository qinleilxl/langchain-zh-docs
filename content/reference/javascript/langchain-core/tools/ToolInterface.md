---
title: ToolInterface
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface
descriptionZh: "接受字符串输入的工具接口。"
status: translated
qualifiedName: "@langchain/core/tools/ToolInterface"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L312
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export interface ToolInterface<
  SchemaT = StringInputToolSchema,
  SchemaInputT = ToolInputSchemaInputType<SchemaT>,
  ToolOutputT = ToolOutputType,
> extends StructuredToolInterface<SchemaT, SchemaInputT, ToolOutputT> {
  call<
    TArg extends StructuredToolCallInput<SchemaT, SchemaInputT>,
    TConfig extends ToolRunnableConfig | undefined,
  >(
    arg: TArg,
    callbacks?: TConfig
  ): Promise<ToolReturnType<NonNullable<TArg>, TConfig, ToolOutputT>>;
}
```

接受字符串输入的工具接口，通常由 `Tool` 类的子类实现。

默认输入模式为 `StringInputToolSchema`。此接口继承结构化工具接口，并为字符串工具提供专用的 `call()` 签名。

## 基类 {#bases}

- [`StructuredToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface)

## 属性 {#properties}

### [`description`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/description) {#member-description-0}

类型：`string`。

工具用途说明。

### [`extras`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/extras) {#member-extras-1}

类型：`Record<string, unknown>`。

模型服务商专用的额外字段，可省略。

用于传递标准工具字段无法容纳的服务商配置。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/lc_namespace) {#member-lc_namespace-2}

类型：`string[]`。

用于定位和序列化该类的命名空间。

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/lc_serializable) {#member-lc_serializable-3}

类型：`boolean`。

标记此对象是否支持 LangChain 序列化。

### [`name`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/name) {#member-name-4}

类型：`string`。

工具的名称。

### [`returnDirect`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/returnDirect) {#member-returnDirect-5}

类型：`boolean`。

是否直接返回工具的结果。

设为 `true` 时，智能体调用此工具后应停止继续循环。

### [`schema`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/schema) {#member-schema-6}

类型：`SchemaT`。

用于描述工具参数的 Zod 模式。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/lc_id) {#member-lc_id-7}

类型：`string[]`。

序列化时用于标识对象的路径。

## 方法 {#methods}

### [`batch`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/batch) {#member-batch-0}

返回类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT[]>`。

按输入列表批量调用工具。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/getName) {#member-getName-1}

返回类型：`string`。

返回此 Runnable 的名称，可为名称附加后缀。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/invoke) {#member-invoke-2}

返回类型：`Promise<ToolReturnType<TArg, TConfig, ToolOutputT>>`。

按传入的参数和配置调用工具。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/stream) {#member-stream-3}

返回类型：`Promise<IterableReadableStreamInterface<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>>`。

以可迭代的可读流返回工具输出。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/transform) {#member-transform-4}

返回类型：`AsyncGenerator<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

将异步输入流转换成工具输出流。

### [`call`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/call) {#member-call-5}

返回类型：`Promise<ToolReturnType<NonNullable<TArg>, TConfig, ToolOutputT>>`。

使用参数调用工具。此方法已弃用，请改用 `invoke()`。

## 继承自 `StructuredToolInterface` 的成员

### [`description`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/description) {#inherited-StructuredToolInterface-description-0}

类型：`string`。

### [`extras`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/extras) {#inherited-StructuredToolInterface-extras-1}

类型：`Record<string, unknown>`。

### [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/lc_namespace) {#inherited-StructuredToolInterface-lc_namespace-2}

类型：`string[]`。

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/lc_serializable) {#inherited-StructuredToolInterface-lc_serializable-3}

类型：`boolean`。

### [`name`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/name) {#inherited-StructuredToolInterface-name-4}

类型：`string`。

### [`returnDirect`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/returnDirect) {#inherited-StructuredToolInterface-returnDirect-5}

类型：`boolean`。

### [`schema`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/schema) {#inherited-StructuredToolInterface-schema-6}

类型：`SchemaT`。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/lc_id) {#inherited-StructuredToolInterface-lc_id-7}

类型：`string[]`。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/batch) {#inherited-StructuredToolInterface-batch-0}

类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT[]>`。

### [`call`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/call) {#inherited-StructuredToolInterface-call-1}

类型：`Promise<ToolReturnType<TArg, TConfig, ToolOutputT>>`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/getName) {#inherited-StructuredToolInterface-getName-2}

类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/invoke) {#inherited-StructuredToolInterface-invoke-3}

类型：`Promise<ToolReturnType<TArg, TConfig, ToolOutputT>>`。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/stream) {#inherited-StructuredToolInterface-stream-4}

类型：`Promise<IterableReadableStreamInterface<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>>`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface/transform) {#inherited-StructuredToolInterface-transform-5}

类型：`AsyncGenerator<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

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

