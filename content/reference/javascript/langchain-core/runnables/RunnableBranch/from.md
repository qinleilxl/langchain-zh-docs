---
title: from
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBranch/from
descriptionZh: 从一组条件和处理步骤构造 RunnableBranch。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBranch/from"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L118
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# from

> `RunnableBranch` 的方法。自 v1.4 起提供。

从一组条件和处理步骤构造 RunnableBranch。

便捷方法。可传入 Runnable、函数或可转换的对象。除最后一项外，数组中的每一项都是二元组：第一项检查条件；如果返回 `true`，就执行第二项。最后一项是在其他条件均不匹配时使用的默认分支。

## 签名 {#signature}

```typescript
static from<RunInput = any, RunOutput = any>(branches: [...BranchLike<RunInput, RunOutput>[], RunnableLike<RunInput, RunOutput>]): RunnableBranch<RunInput, RunOutput>
```

## 参数 {#parameters}

### `branches` {#branches}

类型：`[...BranchLike<RunInput, RunOutput>[], RunnableLike<RunInput, RunOutput>]`。必填。除最后一项外，每项是由条件和 Runnable 组成的二元组；最后一项在其他条件不匹配时作为默认分支。

## 返回值 {#returns}

`RunnableBranch<RunInput, RunOutput>`。返回新的 `RunnableBranch`。

## 示例 {#examples}

```typescript
import { RunnableBranch } from "@langchain/core/runnables";

const branch = RunnableBranch.from([
  [(x: number) => x > 0, (x: number) => x + 1],
  [(x: number) => x < 0, (x: number) => x - 1],
  (x: number) => x
]);
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L118)
