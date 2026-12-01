---
title: RunnableInterface
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface
descriptionZh: 定义所有 Runnable 实现的基础接口。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableInterface"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L23
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableInterface

> `@langchain/core/runnables` 接口。自 v1.4 起提供。

定义所有 Runnable 实现的基础接口。

该接口用于不同版本的 LangChain Core 之间的兼容，在补丁版本中不应改动。继承自 [`SerializableInterface`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializableInterface)。

## 签名 {#signature}

```typescript
interface RunnableInterface<
  RunInput = any,
  RunOutput = any,
  CallOptions extends RunnableConfig = RunnableConfig,
> extends SerializableInterface {
  lc_serializable: boolean;

  invoke(input: RunInput, options?: Partial<CallOptions>): Promise<RunOutput>;

  batch(
    inputs: RunInput[],
    options?: Partial<CallOptions> | Partial<CallOptions>[],
    batchOptions?: RunnableBatchOptions & { returnExceptions?: false }
  ): Promise<RunOutput[]>;

  batch(
    inputs: RunInput[],
    options?: Partial<CallOptions> | Partial<CallOptions>[],
    batchOptions?: RunnableBatchOptions & { returnExceptions: true }
  ): Promise<(RunOutput | Error)[]>;

  batch(
    inputs: RunInput[],
    options?: Partial<CallOptions> | Partial<CallOptions>[],
    batchOptions?: RunnableBatchOptions
  ): Promise<(RunOutput | Error)[]>;

  stream(
    input: RunInput,
    options?: Partial<CallOptions>
  ): Promise<IterableReadableStreamInterface<RunOutput>>;

  transform(
    generator: AsyncGenerator<RunInput>,
    options: Partial<CallOptions>
  ): AsyncGenerator<RunOutput>;

  getName(suffix?: string): string;
}
```

## 属性 {#properties}

### `lc_serializable` {#member-lc_serializable-0}

类型：`boolean`。标记实例是否可以按 LangChain 序列化格式保存。

### `lc_id` {#member-lc_id-1}

类型：`string[]`。可序列化类的标识路径，从 `SerializableInterface` 继承。

## 方法 {#methods}

### [`batch`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/batch) {#member-batch-0}

批量执行多个输入。可共用一份调用配置，也可为每个输入分别传入配置。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/getName) {#member-getName-1}

取得供展示或跟踪使用的名称，允许传入后缀。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/invoke) {#member-invoke-2}

执行一次调用，返回输入对应的结果。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/stream) {#member-stream-3}

从单个输入产生可用异步迭代读取的输出流。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/transform) {#member-transform-4}

消费异步输入生成器，并以异步生成器输出转换结果。

## 继承自 SerializableInterface 的属性 {#inherited-properties}

### `lc_id` {#inherited-SerializableInterface-lc_id-0}

参见上文的 [`lc_id`](#member-lc_id-1)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L23)
