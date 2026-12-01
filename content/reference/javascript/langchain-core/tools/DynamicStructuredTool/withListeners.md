---
title: withListeners
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/withListeners
descriptionZh: "为 Runnable 绑定生命周期监听器并返回新的 Runnable。Run 对象包含运行 ID、类型、输入、输出、错误、开始时间、结束时间以及添加到这次运行的标签和元数据。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/withListeners"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1211
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
withListeners({
    onStart,
    onEnd,
    onError,
  }: {
    onStart?: (run: Run, config?: RunnableConfig) => void | Promise<void>;
    onEnd?: (run: Run, config?: RunnableConfig) => void | Promise<void>;
    onError?: (run: Run, config?: RunnableConfig) => void | Promise<void>;
  }): Runnable<RunInput, RunOutput, CallOptions> {
    return new RunnableBinding<RunInput, RunOutput, CallOptions>({
      bound: this,
      config: {},
      configFactories: [
        (config) => ({
          callbacks: [
            new RootListenersTracer({
              config,
              onStart,
              onEnd,
              onError,
            }),
          ],
        }),
      ],
    });
  }

  asTool<T extends RunInput = RunInput>(fields: {
    name?: string;
    description?: string;
    schema: InteropZodType<T>;
  }): RunnableToolLike<InteropZodType<T | ToolCall>, RunOutput> {
    return convertRunnableToTool<T, RunOutput>(this, fields);
  }
}

export type RunnableBindingArgs<
  RunInput,
  RunOutput,
  CallOptions extends RunnableConfig = RunnableConfig,
> = {
  bound: Runnable<RunInput, RunOutput, CallOptions>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

为 Runnable 绑定生命周期监听器并返回新的 Runnable。`Run` 对象包含运行 ID、类型、输入、输出、错误、开始时间、结束时间以及添加到这次运行的标签和元数据。

通过 `onStart`、`onEnd` 或 `onError` 监听运行生命周期。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `params` {#params}

包含回调函数的对象。

## 返回值 {#returns}

返回绑定了运行生命周期回调的 Runnable。

相关类型：[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)、[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)。

