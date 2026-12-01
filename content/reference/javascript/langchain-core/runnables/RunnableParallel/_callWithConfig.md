---
title: _callWithConfig
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel/_callWithConfig
descriptionZh: 用规范化后的配置和回调流程执行一次调用。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableParallel/_callWithConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L360
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _callWithConfig

> `RunnableParallel` 的方法。自 v1.4 起提供。

用规范化后的配置和回调流程执行一次调用。

先规范化调用选项，并在有回调管理器时记录本次运行的开始。然后调用指定函数，使用配置的中止信号等待结果，并记录结束或错误。运行 ID 在开始后从传给函数的配置中移除，避免下游错误沿用当前运行的 ID。

> **源码说明：** 签名展开官方页面中的内联配置对象，并按源码保留函数联合类型的括号。

## 签名 {#signature}

```typescript
protected async _callWithConfig<T extends RunInput>(
  func:
    | ((input: T) => Promise<Record<string, any>>)
    | ((
        input: T,
        config?: Partial<RunnableConfig>,
        runManager?: CallbackManagerForChainRun
      ) => Promise<Record<string, any>>),
  input: T,
  options?: Partial<RunnableConfig> & { runType?: string }
): Promise<Record<string, any>>
```

## 参数 {#parameters}

### `func` {#func}

类型：`((input: T) => Promise<Record<string, any>>) | ((input: T, config?: Partial<RunnableConfig>, runManager?: CallbackManagerForChainRun) => Promise<Record<string, any>>)`。必填。执行本次调用的异步函数。它可以只接收输入，也可以读取配置和运行管理器。

### `input` {#input}

类型：`T`。必填。传给 Runnable 或执行函数的输入。

### `options` {#options}

类型：`Partial<RunnableConfig> & { runType?: string }`。可选。本次运行的配置。可选的 `runType` 字段用于指定回调中的运行类型。

## 返回值 {#returns}

`Promise<Record<string, any>>`。解析为函数的输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L360)
