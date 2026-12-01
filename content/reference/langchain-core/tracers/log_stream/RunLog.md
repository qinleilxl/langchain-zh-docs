---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLog"
title: "RunLog"
qualifiedName: "langchain_core.tracers.log_stream.RunLog"
descriptionZh: "包含运行状态的日志。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L169"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

包含运行状态的日志。

继承 `RunLogPatch`。使用 `+` 将右侧的 `RunLogPatch` 应用到当前状态，可得到新的 `RunLog`。虽然运算符的上游 docstring 提到了右侧也可以是 `RunLog`，但固定实现只接受类型恰为 `RunLogPatch` 的实例。

## 签名 {#signature}

~~~python
def __init__(self, *ops: dict[str, Any], state: RunState) -> None:
~~~

## 参数 {#parameters}

- <span id="ops"></span>`*ops: dict[str, Any]`：用于构建运行状态的 JSON Patch 操作。
- <span id="state"></span>`state: RunState`：运行日志的初始状态。

## 基类 {#extends}

[`RunLogPatch`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLogPatch)

## 构造方式 {#member-__init__-0}

上方是固定源码中的构造方法签名。通过类名调用；`self` 由 Python 提供。

## 属性 {#properties}

- <span id="member-state-0"></span>[`state`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLog/state)：按顺序应用补丁操作后得到的当前运行日志状态。

## 继承自 `RunLogPatch` {#inherited-runlogpatch}

- <span id="inherited-RunLogPatch-ops-0"></span>[`ops`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLogPatch/ops)：按顺序描述如何从空字典构造运行状态的一组 JSON Patch 操作。
