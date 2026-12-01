---
title: BranchLike
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/runnables/BranchLike
descriptionZh: 表示 RunnableBranch 可转换为分支的数据。
status: translated
qualifiedName: "@langchain/core/runnables/BranchLike"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L26
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BranchLike

> `@langchain/core/runnables` 类型别名。自 v1.4 起提供。

表示 RunnableBranch 可转换为分支的数据。

这是一个二元组：第一项产生布尔值，用于判断是否执行分支；第二项执行分支并产生输出。两项均为 [`RunnableLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLike)，可分别使用 Runnable、函数或符合约定的对象。

## 签名 {#signature}

```typescript
type BranchLike<RunInput, RunOutput> = [
  RunnableLike<RunInput, boolean>,
  RunnableLike<RunInput, RunOutput>,
];
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L26)
