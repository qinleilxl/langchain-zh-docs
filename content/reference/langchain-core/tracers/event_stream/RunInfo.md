---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo"
title: "RunInfo"
qualifiedName: "langchain_core.tracers.event_stream.RunInfo"
descriptionZh: "记录运行信息及其元数据的字典类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L59"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

记录运行信息及其元数据的字典类型。

除 `inputs`、`tool_call_id` 显式标记为可省略外，其他键均为必需字段。

## 签名 {#signature}

~~~python
class RunInfo(TypedDict):
    name: str
    tags: list[str]
    metadata: dict[str, Any]
    run_type: str
    inputs: NotRequired[Any]
    parent_run_id: UUID | None
    tool_call_id: NotRequired[str | None]
~~~

## 基类 {#extends}

`TypedDict`

## 构造方式 {#member-__init__-0}

通过字典字面量或关键字参数创建。运行时得到普通字典，`TypedDict` 不执行类型验证；字段的类型与可选性见上方声明。

## 属性 {#properties}

- <span id="member-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo/name)：运行的名称，用于标识事件由哪个组件产生。
- <span id="member-tags-1"></span>[`tags`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo/tags)：与运行关联的标签列表。
- <span id="member-metadata-2"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo/metadata)：与运行关联的元数据键值对。
- <span id="member-run_type-3"></span>[`run_type`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo/run_type)：运行的类型，例如 `chain`、`llm` 或 `chat_model`。
- <span id="member-inputs-4"></span>[`inputs`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo/inputs)：本次运行的输入，可省略。键缺省与显式存入 `None` 是不同状态。
- <span id="member-parent_run_id-5"></span>[`parent_run_id`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo/parent_run_id)：父运行的 UUID；根运行对应 `None`。
- <span id="member-tool_call_id-6"></span>[`tool_call_id`](https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo/tool_call_id)：与运行关联的工具调用 ID。键可以省略，值也可以是 `None`；实现用它把工具出错事件关联到具体工具调用。
