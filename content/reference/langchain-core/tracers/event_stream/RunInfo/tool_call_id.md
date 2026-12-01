---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/RunInfo/tool_call_id"
title: "tool_call_id"
qualifiedName: "langchain_core.tracers.event_stream.RunInfo.tool_call_id"
descriptionZh: "与运行关联的工具调用 ID。键可以省略，值也可以是 `None`；实现用它把工具出错事件关联到具体工具调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L83"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

与运行关联的工具调用 ID。键可以省略，值也可以是 `None`；实现用它把工具出错事件关联到具体工具调用。

## 签名 {#signature}

~~~python
tool_call_id: NotRequired[str | None]
~~~
