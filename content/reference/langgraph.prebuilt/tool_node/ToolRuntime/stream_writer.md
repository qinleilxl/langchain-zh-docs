---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime/stream_writer
title: stream_writer
kind: attribute
descriptionZh: 用于工具执行过程中的自定义流式事件。
qualifiedName: langgraph.prebuilt.tool_node.ToolRuntime.stream_writer
status: translated
version: 1.1.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/langgraph/prebuilt/tool_node.py#L1759
licenseSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/LICENSE
---

`StreamWriter` 是可调用对象，使用 `runtime.stream_writer(value)` 发送自定义流数据。要在 `tools` 通道发送工具的部分输出，则使用 [`emit_output_delta()`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime/emit_output_delta)。

## 签名 {#signature}

```python
stream_writer: StreamWriter
```

参见 [`ToolRuntime`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime)。
