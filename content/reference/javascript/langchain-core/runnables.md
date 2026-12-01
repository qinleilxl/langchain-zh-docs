---
title: runnables
kind: module
source: https://reference.langchain.com/javascript/langchain-core/runnables
descriptionZh: 提供 Runnable 的基础接口、可组合的包装器、调用配置与辅助函数。
status: translated
qualifiedName: "@langchain/core/runnables"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# runnables

> `@langchain/core/runnables` 模块。自 v1.4 起提供。

提供 Runnable 的基础接口、可组合的包装器、调用配置与辅助函数。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/runnables";
```

## 函数 {#functions}

### [`_coerceToRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/_coerceToRunnable) {#member-_coerceToRunnable-0}

将函数、Runnable 或映射转换为 Runnable。

### [`ensureConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/ensureConfig) {#member-ensureConfig-1}

规范化调用配置并补全默认值。

### [`getCallbackManagerForConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/getCallbackManagerForConfig) {#member-getCallbackManagerForConfig-2}

根据调用配置获取回调管理器。

### [`mergeConfigs`](https://reference.langchain.com/javascript/langchain-core/runnables/mergeConfigs) {#member-mergeConfigs-3}

按字段规则合并多份调用配置。

### [`patchConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/patchConfig) {#member-patchConfig-4}

更新调用配置中的指定字段。

### [`pickRunnableConfigKeys`](https://reference.langchain.com/javascript/langchain-core/runnables/pickRunnableConfigKeys) {#member-pickRunnableConfigKeys-5}

提取标准 Runnable 配置字段。

### [`raceWithSignal`](https://reference.langchain.com/javascript/langchain-core/runnables/raceWithSignal) {#member-raceWithSignal-6}

等待 Promise 完成或收到中止信号。

## 类 {#classes}

### [`RouterRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/RouterRunnable) {#member-RouterRunnable-0}

按输入的路由键选择并运行一个 Runnable。

### [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable) {#member-Runnable-1}

支持调用、批处理、流式输出及转换的基础工作单元。

### [`RunnableAssign`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableAssign) {#member-RunnableAssign-2}

在对象输入中添加计算所得的键值。

### [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) {#member-RunnableBinding-3}

为底层 Runnable 绑定调用配置。

### [`RunnableBranch`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBranch) {#member-RunnableBranch-4}

依次判断条件，执行匹配分支或默认分支。

### [`RunnableEach`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableEach) {#member-RunnableEach-5}

对数组中的每个输入执行同一个 Runnable。

### [`RunnableLambda`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLambda) {#member-RunnableLambda-6}

把函数包装为 Runnable。

### [`RunnableMap`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap) {#member-RunnableMap-7}

执行由多个键对应的 Runnable，返回按键组织的结果。

### [`RunnableParallel`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel) {#member-RunnableParallel-8}

对同一输入并行运行多个 Runnable，按键返回结果。

### [`RunnablePassthrough`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePassthrough) {#member-RunnablePassthrough-9}

原样传递输入，也可执行附加操作。

### [`RunnablePick`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePick) {#member-RunnablePick-10}

从对象输入中选取指定字段。

### [`RunnableRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry) {#member-RunnableRetry-11}

失败时按重试配置重新执行底层 Runnable。

### [`RunnableSequence`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence) {#member-RunnableSequence-12}

依次执行多个 Runnable，将上一步的输出交给下一步。

### [`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike) {#member-RunnableToolLike-13}

将 Runnable 封装为具有输入 schema 和元数据的工具。

### [`RunnableWithFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks) {#member-RunnableWithFallbacks-14}

原 Runnable 失败后依次尝试备用 Runnable。

### [`RunnableWithMessageHistory`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory) {#member-RunnableWithMessageHistory-15}

管理 LCEL 链的会话消息历史。已弃用，请改用 LangGraph 的内置持久化。

## 接口 {#interfaces}

### [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig) {#member-RunnableConfig-0}

定义传给 Runnable 的配置，包括回调、标签、并发、超时和运行标识。

### [`RunnableInterface`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface) {#member-RunnableInterface-1}

定义所有 Runnable 实现的基础接口。

### [`RunnableToolLikeArgs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLikeArgs) {#member-RunnableToolLikeArgs-2}

定义将 Runnable 包装为工具所需的名称、输入 schema 和配置。

### [`RunnableWithMessageHistoryInputs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistoryInputs) {#member-RunnableWithMessageHistoryInputs-3}

定义消息历史包装器所需的 Runnable、历史读取函数及消息字段。

## 类型别名 {#type-aliases}

### [`Branch`](https://reference.langchain.com/javascript/langchain-core/runnables/Branch) {#member-Branch-0}

表示 RunnableBranch 中的一个分支。

### [`BranchLike`](https://reference.langchain.com/javascript/langchain-core/runnables/BranchLike) {#member-BranchLike-1}

表示 RunnableBranch 可转换为分支的数据。

### [`RouterInput`](https://reference.langchain.com/javascript/langchain-core/runnables/RouterInput) {#member-RouterInput-2}

指定 RouterRunnable 选择的路由及传给目标 Runnable 的值。

### [`RunnableBatchOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBatchOptions) {#member-RunnableBatchOptions-3}

设置 Runnable 批量执行时的异常处理方式。

### [`RunnableBindingArgs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBindingArgs) {#member-RunnableBindingArgs-4}

定义创建 RunnableBinding 所需的底层 Runnable 与配置。

### [`RunnableFunc`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableFunc) {#member-RunnableFunc-5}

描述可以作为 Runnable 执行的同步或异步函数。

### [`RunnableIOSchema`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableIOSchema) {#member-RunnableIOSchema-6}

描述 Runnable 的输入或输出 schema。

### [`RunnableLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLike) {#member-RunnableLike-7}

表示可转换为 Runnable 的接口实现、函数或映射。

### [`RunnableRetryFailedAttemptHandler`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetryFailedAttemptHandler) {#member-RunnableRetryFailedAttemptHandler-8}

表示重试过程中单次尝试失败时调用的处理函数。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/index.ts#L1)
