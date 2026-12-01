---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/constructor
descriptionZh: "为 Runnable 子类初始化可序列化字段。"
status: translated
qualifiedName: "@langchain/core/runnables/Runnable/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L165
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable) 的构造函数。自 v1.4 起提供。

为 Runnable 子类初始化可序列化字段。

此构造函数继承自 `Serializable`。Runnable 是抽象类，只能通过子类实例化。

## 签名 {#signature}

```typescript
abstract new <
  RunInput = any,
  RunOutput = any,
  CallOptions extends RunnableConfig = RunnableConfig,
>(kwargs?: SerializedFields, ..._args: never[]) => Runnable<RunInput, RunOutput, CallOptions>
```

## 参数 {#parameters}

### `kwargs` {#kwargs}

类型：`SerializedFields`。可选。要记录的构造字段。省略时使用空对象。如果子类指定了 `lc_serializable_keys`，只保留其中列出的字段。

### `_args` {#_args}

类型：`never[]`。可省略的剩余参数；正常调用不应传入任何额外参数。

## 返回值 {#returns}

`Runnable<RunInput, RunOutput, CallOptions>`。构造子类时，初始化该子类实例的可序列化字段。

## 相关类型 {#related-types}

- [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)
- [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L165)
