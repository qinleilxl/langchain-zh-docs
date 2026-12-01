---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLambda/constructor
descriptionZh: "将函数封装成可组合的 Runnable。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableLambda/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2589
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableLambda`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLambda) 的构造函数。自 v1.4 起提供。

将函数封装成可组合的 Runnable。

## 签名 {#signature}

```typescript
new <
  RunInput,
  RunOutput,
  CallOptions extends RunnableConfig = RunnableConfig,
>(fields: {
  func:
    | RunnableFunc<
        RunInput,
        RunOutput | Runnable<RunInput, RunOutput, CallOptions>,
        CallOptions
      >
    | TraceableFunction<
        RunnableFunc<
          RunInput,
          RunOutput | Runnable<RunInput, RunOutput, CallOptions>,
          CallOptions
        >
      >;
}) => RunnableLambda<RunInput, RunOutput, CallOptions>
```

## 参数 {#parameters}

### `fields` {#fields}

类型见上面的签名。必填。必须提供 `func`。

- `func`：普通 [`RunnableFunc`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableFunc) 或其可追踪版本 `TraceableFunction`，可同步或异步返回结果。
- 函数也可以返回具有相同输入、输出和配置类型的 Runnable；执行时会在递归上限允许的情况下继续调用该 Runnable。若传入可追踪函数，构造器会改用 `RunnableTraceable` 包装它。

## 返回值 {#returns}

`RunnableLambda<RunInput, RunOutput, CallOptions>`。新建的 [`RunnableLambda`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLambda) 实例。

## 相关类型 {#related-types}

- [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)
- [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2589)
