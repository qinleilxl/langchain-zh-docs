---
title: RunnableToolLikeArgs
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLikeArgs
descriptionZh: 定义将 Runnable 包装为工具所需的名称、输入 schema 和配置。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLikeArgs"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3469
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableToolLikeArgs

> `@langchain/core/runnables` 接口。自 v1.4 起提供。

定义将 Runnable 包装为工具所需的名称、输入 schema 和配置。

继承 [`RunnableBindingArgs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBindingArgs) 中除 `config` 外的字段，并重新将 `config` 声明为可选。

## 签名 {#signature}

```typescript
interface RunnableToolLikeArgs<
  RunInput extends InteropZodType = InteropZodType,
  RunOutput = unknown,
> extends Omit<
  RunnableBindingArgs<InferInteropZodOutput<RunInput>, RunOutput>,
  "config"
> {
  name: string;

  description?: string;

  schema: RunInput;

  config?: RunnableConfig;
}
```

## 属性 {#properties}

### `bound` {#member-bound-0}

类型：`Runnable<InferInteropZodOutput<RunInput>, RunOutput>`。实际接受输入并产生输出的底层 Runnable。其输入类型从工具 schema 的输出类型推导。

### `config` {#member-config-1}

类型：`RunnableConfig`。可选。绑定的调用配置。调用时会与当次传入的配置合并。

### `configFactories` {#member-configFactories-2}

类型：`Array<(config: RunnableConfig) => RunnableConfig | Promise<RunnableConfig>>`。可选。配置工厂列表。每个工厂接收一份配置，可同步或异步返回配置。

### `description` {#member-description-3}

类型：`string`。可选的工具用途描述。

### `name` {#member-name-4}

类型：`string`。工具名称。

### `schema` {#member-schema-5}

类型：`RunInput`。用于校验工具输入的 Zod 兼容 schema。

### `kwargs` {#member-kwargs-6}

类型：`Partial<RunnableConfig>`。可选。已弃用，请改用 `config`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3469)
