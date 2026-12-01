---
title: RunnableBindingArgs
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBindingArgs
descriptionZh: 定义创建 RunnableBinding 所需的底层 Runnable 与配置。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBindingArgs"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1260
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableBindingArgs

> `@langchain/core/runnables` 类型别名。自 v1.4 起提供。

定义创建 RunnableBinding 所需的底层 Runnable 与配置。

## 签名 {#signature}

```typescript
type RunnableBindingArgs<
  RunInput,
  RunOutput,
  CallOptions extends RunnableConfig = RunnableConfig,
> = {
  bound: Runnable<RunInput, RunOutput, CallOptions>;
  kwargs?: Partial<CallOptions>;
  config: RunnableConfig;
  configFactories?: Array<
    (config: RunnableConfig) => RunnableConfig | Promise<RunnableConfig>
  >;
};
```

## 属性 {#properties}

### `bound` {#member-bound-0}

类型：`Runnable<RunInput, RunOutput, CallOptions>`。实际接受输入并产生输出的底层 Runnable。

### `config` {#member-config-1}

类型：`RunnableConfig`。绑定的调用配置。调用时会与当次传入的配置合并。

### `configFactories` {#member-configFactories-2}

类型：`Array<(config: RunnableConfig) => RunnableConfig | Promise<RunnableConfig>>`。可选。配置工厂列表。每个工厂接收一份配置，可同步或异步返回配置。

### `kwargs` {#member-kwargs-3}

类型：`Partial<CallOptions>`。可选。已弃用，请改用 `config`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1260)
