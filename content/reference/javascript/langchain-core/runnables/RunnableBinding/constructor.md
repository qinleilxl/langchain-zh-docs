---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/constructor
descriptionZh: "封装一个 Runnable，并为后续调用绑定配置。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1338
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的构造函数。自 v1.4 起提供。

封装一个 Runnable，并为后续调用绑定配置。

## 签名 {#signature}

```typescript
new <
  RunInput,
  RunOutput,
  CallOptions extends RunnableConfig = RunnableConfig,
>(fields: RunnableBindingArgs<RunInput, RunOutput, CallOptions>) => RunnableBinding<RunInput, RunOutput, CallOptions>
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`RunnableBindingArgs<RunInput, RunOutput, CallOptions>`。必填。底层 Runnable 和要绑定的配置，类型见 [`RunnableBindingArgs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBindingArgs)。

- `bound`：被包装的 Runnable。调用包装器会把实际执行交给它。
- `config`：预先绑定的运行配置。调用时会与当次配置合并。
- `configFactories`（可选）：接收合并后的配置并返回补充配置的函数，可同步或异步返回。
- `kwargs`（可选，已弃用）：保留的旧式选项字段。请改用 `config`。

## 返回值 {#returns}

`RunnableBinding<RunInput, RunOutput, CallOptions>`。新建的 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 实例。

## 相关类型 {#related-types}

- [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)
- [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1338)
