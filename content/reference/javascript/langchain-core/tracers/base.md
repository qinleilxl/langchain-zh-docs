---
title: tracers/base
kind: module
source: https://reference.langchain.com/javascript/langchain-core/tracers/base
descriptionZh: "追踪回调的基类、运行记录和类型守卫。"
status: translated
qualifiedName: "@langchain/core/tracers/base"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tracers/base.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

`BaseTracer` 是 LangChain 追踪器的抽象基类。这个模块也定义了常规运行与代理运行的记录类型。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/tracers/base";
```

## 函数 {#functions}

### [`isBaseTracer`](https://reference.langchain.com/javascript/langchain-core/tracers/base/isBaseTracer) {#member-isBaseTracer-0}

类型守卫，用于判断一个 `BaseCallbackHandler` 是否符合 `BaseTracer`。

## 类 {#classes}

### [`BaseTracer`](https://reference.langchain.com/javascript/langchain-core/tracers/base/BaseTracer) {#member-BaseTracer-0}

LangChain 回调处理器的抽象基类。子类可以覆盖基类提供的可选方法，以处理应用执行过程中发生的事件。

## 接口 {#interfaces}

### [`AgentRun`](https://reference.langchain.com/javascript/langchain-core/tracers/base/AgentRun) {#member-AgentRun-0}

带有 `actions` 列表的运行记录。列表中的元素是 `AgentAction`。

### [`Run`](https://reference.langchain.com/javascript/langchain-core/tracers/base/Run) {#member-Run-1}

在 LangSmith 的 `BaseRun` 上补充子运行、事件列表和执行顺序等追踪字段。

## 类型别名 {#type-aliases}

### [`RunType`](https://reference.langchain.com/javascript/langchain-core/tracers/base/RunType) {#member-RunType-0}

运行类型标签，类型为 `string`。
