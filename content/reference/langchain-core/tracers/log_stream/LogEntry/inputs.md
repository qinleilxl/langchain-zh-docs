---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry/inputs"
title: "inputs"
qualifiedName: "langchain_core.tracers.log_stream.LogEntry.inputs"
descriptionZh: "该运行的输入。此键可以缺省；上游说明指出，当前不能通过 `astream_log` 获取此字段。固定实现仅在内部采用 `streaming_events` 格式时为子运行附加此键。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L68"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

该运行的输入。此键可以缺省；上游说明指出，当前不能通过 `astream_log` 获取此字段。固定实现仅在内部采用 `streaming_events` 格式时为子运行附加此键。

## 签名 {#signature}

~~~python
inputs: NotRequired[Any | None]
~~~
