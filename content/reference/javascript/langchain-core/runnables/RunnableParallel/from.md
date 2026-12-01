---
title: from
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel/from
descriptionZh: 从按键组织的步骤创建并行执行的映射。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableParallel/from"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2325
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# from

> `RunnableParallel` 的方法。自 v1.4 起提供。

从按键组织的步骤创建并行执行的映射。

这是继承自 `RunnableMap` 的静态方法。它保持各步骤的键，并把每个值转换为 Runnable。即使通过 `RunnableParallel.from()` 调用，此版本也返回 `RunnableMap` 实例。

## 签名 {#signature}

```typescript
static from<RunInput, RunOutput extends Record<string, any> = Record<string, any>>(steps: RunnableMapLike<RunInput, RunOutput>): RunnableMap<RunInput, RunOutput>
```

## 参数 {#parameters}

### `steps` {#steps}

类型：`RunnableMapLike<RunInput, RunOutput>`。必填。由步骤名称映射到 Runnable 或可转换值的对象。

## 返回值 {#returns}

`RunnableMap<RunInput, RunOutput>`。返回新的 `RunnableMap`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2325)
