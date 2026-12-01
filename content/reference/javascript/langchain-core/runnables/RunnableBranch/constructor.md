---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBranch/constructor
descriptionZh: "用一组有序的条件分支和一个默认分支创建 Runnable。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBranch/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L83
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableBranch`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBranch) 的构造函数。自 v1.4 起提供。

用一组有序的条件分支和一个默认分支创建 Runnable。

## 签名 {#signature}

```typescript
new <RunInput = any, RunOutput = any>(fields: {
  branches: Branch<RunInput, RunOutput>[];
  default: Runnable<RunInput, RunOutput>;
}) => RunnableBranch<RunInput, RunOutput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型见上面的签名。必填。分支定义，包含 `branches` 和 `default` 两项。

- `branches`：按匹配顺序排列。每个 [`Branch`](https://reference.langchain.com/javascript/langchain-core/runnables/Branch) 由两个 Runnable 组成，分别用于检查条件和执行分支。只执行第一个条件为真的分支。
- `default`：没有任何分支匹配时运行的 Runnable。

## 返回值 {#returns}

`RunnableBranch<RunInput, RunOutput>`。新建的 [`RunnableBranch`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBranch) 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L83)
