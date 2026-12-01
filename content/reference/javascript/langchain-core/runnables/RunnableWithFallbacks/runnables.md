---
title: runnables
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/runnables
descriptionZh: "依次产出主 Runnable 和各个备用 Runnable。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithFallbacks/runnables"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2983
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# runnables

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableWithFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks) 的方法。自 v1.4 起提供。

依次产出主 Runnable 和各个备用 Runnable。

这是同步生成器方法。遍历时先得到 `runnable`，再按列表顺序得到 `fallbacks` 中的各项。此方法只遍历这些对象，不会执行它们。

## 签名 {#signature}

```typescript
*runnables(): Generator<Runnable<RunInput, RunOutput>, void, unknown>
```

## 返回值 {#returns}

`Generator<Runnable<RunInput, RunOutput>, void, unknown>`。用于按尝试顺序遍历 Runnable 的生成器。

## 相关类型 {#related-types}

[`Generator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator)、[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2983)
