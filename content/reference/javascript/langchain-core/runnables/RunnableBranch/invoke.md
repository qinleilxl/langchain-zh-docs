---
title: invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBranch/invoke
descriptionZh: 按此 Runnable 的实现执行一次调用。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBranch/invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L181
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# invoke

> `RunnableBranch` 的方法。自 v1.4 起提供。

按此 Runnable 的实现执行一次调用。

按顺序检查各分支条件，执行第一个满足条件的分支。如果没有匹配分支，或所选分支的返回值在 JavaScript 中为假值，固定版本也会执行默认分支。

## 签名 {#signature}

```typescript
invoke(input: RunInput, config: RunnableConfig = {}): Promise<RunOutput>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。必填。传给当前 Runnable 的输入。

### `config` {#config}

类型：`RunnableConfig`。可选。本次运行的配置。默认值为 `{}`。

## 返回值 {#returns}

`Promise<RunOutput>`。解析为调用的结果。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L181)
