---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunState"
title: "RunState"
qualifiedName: "langchain_core.tracers.log_stream.RunState"
descriptionZh: "根运行的当前日志状态。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L84"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根运行的当前日志状态。

这个 `TypedDict` 区分根运行自身的输出与 `logs` 中的子运行。

## 签名 {#signature}

~~~python
class RunState(TypedDict):
    id: str
    streamed_output: list[Any]
    final_output: Any | None
    name: str
    type: str
    logs: dict[str, LogEntry]
~~~

## 基类 {#extends}

`TypedDict`

## 构造方式 {#member-__init__-0}

通过字典字面量或关键字参数创建。运行时得到普通字典，`TypedDict` 不执行类型验证；字段的类型与可选性见上方声明。

## 属性 {#properties}

- <span id="member-id-0"></span>[`id`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunState/id)：根运行的 ID，以字符串存储。
- <span id="member-streamed_output-1"></span>[`streamed_output`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunState/streamed_output)：`Runnable.stream()` 产生的输出分块列表。
- <span id="member-final_output-2"></span>[`final_output`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunState/final_output)：根运行的最终输出，通常是对 `streamed_output` 逐项执行 `+` 的聚合结果。
- <span id="member-name-3"></span>[`name`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunState/name)：被运行对象的名称。
- <span id="member-type-4"></span>[`type`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunState/type)：运行对象所属的类型，如 `prompt`、`chain` 或 `llm`。
- <span id="member-logs-5"></span>[`logs`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunState/logs)：由运行名映射到子运行日志条目的字典。设置筛选条件后，只包含符合条件的子运行。
