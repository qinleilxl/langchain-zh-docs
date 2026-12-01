---
title: Branch
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/runnables/Branch
descriptionZh: 表示 RunnableBranch 中的一个分支。
status: translated
qualifiedName: "@langchain/core/runnables/Branch"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L21
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Branch

> `@langchain/core/runnables` 类型别名。自 v1.4 起提供。

表示 RunnableBranch 中的一个分支。

元组中的第一项是条件 Runnable，用于判断是否执行此分支。条件返回 `true` 时，执行第二项所表示的分支 Runnable。两项接受相同类型的输入。

## 签名 {#signature}

```typescript
type Branch<RunInput, RunOutput> = [
  Runnable<RunInput, boolean>,
  Runnable<RunInput, RunOutput>,
];
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L21)
