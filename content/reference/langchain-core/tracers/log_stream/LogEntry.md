---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry"
title: "LogEntry"
qualifiedName: "langchain_core.tracers.log_stream.LogEntry"
descriptionZh: "运行日志中的一条子运行记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L41"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

运行日志中的一条子运行记录。

这是用于描述字典结构的 `TypedDict`。除标记为 `NotRequired` 的 `inputs` 外，其余键均为必需项；值的类型含 `None` 并不表示键可省略。

## 签名 {#signature}

~~~python
class LogEntry(TypedDict):
    id: str
    name: str
    type: str
    tags: list[str]
    metadata: dict[str, Any]
    start_time: str
    streamed_output_str: list[str]
    streamed_output: list[Any]
    inputs: NotRequired[Any | None]
    final_output: Any | None
    end_time: str | None
~~~

## 基类 {#extends}

`TypedDict`

## 构造方式 {#member-__init__-0}

通过字典字面量或关键字参数创建。运行时得到普通字典，`TypedDict` 不执行类型验证；字段的类型与可选性见上方声明。

## 属性 {#properties}

- <span id="member-id-0"></span>[`id`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/id)：子运行的 ID，以字符串存储。
- <span id="member-name-1"></span>[`name`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/name)：被运行对象的名称。
- <span id="member-type-2"></span>[`type`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/type)：运行对象所属的类型，如 `prompt`、`chain` 或 `llm`。
- <span id="member-tags-3"></span>[`tags`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/tags)：该运行附带的标签列表。
- <span id="member-metadata-4"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/metadata)：该运行的元数据键值对。
- <span id="member-start_time-5"></span>[`start_time`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/start_time)：运行开始时的 ISO 8601 时间戳。
- <span id="member-streamed_output_str-6"></span>[`streamed_output_str`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/streamed_output_str)：在适用情况下，记录该 LLM 运行流式输出的 token 字符串列表。
- <span id="member-streamed_output-7"></span>[`streamed_output`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/streamed_output)：该运行流式产生的输出分块列表（如果有）。
- <span id="member-inputs-8"></span>[`inputs`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/inputs)：该运行的输入。此键可以缺省；上游说明指出，当前不能通过 `astream_log` 获取此字段。固定实现仅在内部采用 `streaming_events` 格式时为子运行附加此键。
- <span id="member-final_output-9"></span>[`final_output`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/final_output)：该子运行的最终输出。只有运行成功结束后才可取得。
- <span id="member-end_time-10"></span>[`end_time`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/end_time)：运行结束时的 ISO 8601 时间戳；运行结束前为 `None`。
