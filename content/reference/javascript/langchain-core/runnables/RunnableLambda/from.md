---
title: from
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLambda/from
descriptionZh: 把一个函数包装成 RunnableLambda。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableLambda/from"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2619
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# from

> `RunnableLambda` 的方法。自 v1.4 起提供。

把一个函数包装成 RunnableLambda。

这是创建包装器的静态方法。函数可以同步返回，也可以返回 Promise；它的输出也可以是另一个 Runnable。

## 签名 {#signature}

```typescript
static from<RunInput, RunOutput, CallOptions extends RunnableConfig<Record<string, any>> = RunnableConfig<Record<string, any>>>(func: RunnableFunc<RunInput, RunOutput | Runnable<RunInput, RunOutput, CallOptions>, CallOptions>): RunnableLambda<RunInput, RunOutput, CallOptions>
```

## 参数 {#parameters}

### `func` {#func}

类型：`RunnableFunc<RunInput, RunOutput | Runnable<RunInput, RunOutput, CallOptions>, CallOptions>`。必填。要封装的函数。

## 返回值 {#returns}

`RunnableLambda<RunInput, RunOutput, CallOptions>`。返回包装该函数的 `RunnableLambda`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2619)
