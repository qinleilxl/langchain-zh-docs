---
title: _coerceToRunnable
kind: function
source: https://reference.langchain.com/javascript/langchain-core/runnables/_coerceToRunnable
descriptionZh: 将函数、Runnable 或可转换的对象统一转换为 Runnable。
status: translated
qualifiedName: "@langchain/core/runnables/_coerceToRunnable"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3177
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _coerceToRunnable

> `@langchain/core/runnables` 函数。自 v1.4 起提供。

传入的值若已经是 Runnable，则直接返回；若是函数，则用 `RunnableLambda` 包装。若是非数组对象，则递归转换各个属性值，并用转换后的对象构造 `RunnableMap`。不支持的类型会抛出异常。

## 签名 {#signature}

```typescript
_coerceToRunnable<RunInput, RunOutput, CallOptions extends RunnableConfig<Record<string, any>> = RunnableConfig<Record<string, any>>>(coerceable: RunnableLike<RunInput, RunOutput, CallOptions>): Runnable<RunInput, Exclude<RunOutput, Error>, CallOptions>
```

## 参数 {#parameters}

### `coerceable` {#coerceable}

类型：`RunnableLike<RunInput, RunOutput, CallOptions>`。必填。要转换的 Runnable、函数或对象。

## 返回值 {#returns}

`Runnable<RunInput, Exclude<RunOutput, Error>, CallOptions>`。返回的 Runnable 在类型层面从输出类型中排除了 `Error`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3177)
