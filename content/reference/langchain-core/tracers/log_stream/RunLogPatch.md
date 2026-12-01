---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLogPatch"
title: "RunLogPatch"
qualifiedName: "langchain_core.tracers.log_stream.RunLogPatch"
descriptionZh: "运行日志的增量补丁。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L116"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

运行日志的增量补丁。

补丁可按顺序相加，得到含合并操作和重建状态的 `RunLog`。在固定版本中，右操作数必须恰好是 `RunLogPatch` 类型（不接受 `RunLog` 等子类），否则抛出 `TypeError`。

## 签名 {#signature}

~~~python
def __init__(self, *ops: dict[str, Any]) -> None:
~~~

## 参数 {#parameters}

- <span id="ops"></span>`*ops: dict[str, Any]`：按顺序应用到运行状态的 JSON Patch 操作。

## 基类 {#extends}

## 构造方式 {#member-__init__-0}

上方是固定源码中的构造方法签名。通过类名调用；`self` 由 Python 提供。

## 属性 {#properties}

- <span id="member-ops-0"></span>[`ops`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLogPatch/ops)：按顺序描述如何从空字典构造运行状态的一组 JSON Patch 操作。
