---
title: RunnableLike
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLike
descriptionZh: 表示可转换为 Runnable 的接口实现、函数或映射。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableLike"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L91
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableLike

> `@langchain/core/runnables` 类型别名。自 v1.4 起提供。

表示可转换为 Runnable 的接口实现、函数或映射。

可以传入 [`RunnableInterface`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface) 的实现、符合 [`RunnableFunc`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableFunc) 的函数，或 `RunnableMapLike` 映射。映射的每个值都是另一个接受同一输入的 `RunnableLike`，负责生成相应的输出字段。

## 签名 {#signature}

```typescript
type RunnableLike<
  RunInput = any,
  RunOutput = any,
  CallOptions extends RunnableConfig = RunnableConfig,
> =
  | RunnableInterface<RunInput, RunOutput, CallOptions>
  | RunnableFunc<RunInput, RunOutput, CallOptions>
  | RunnableMapLike<RunInput, RunOutput>;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L91)
