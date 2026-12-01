---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime/emit_output_delta
title: emit_output_delta
kind: method
descriptionZh: 在 tools 流式通道发送工具的部分输出。
qualifiedName: langgraph.prebuilt.tool_node.ToolRuntime.emit_output_delta
version: 1.1.2
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/prebuilt/langgraph/prebuilt/tool_node.py#L1766
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/prebuilt/LICENSE
---

在 `tools` 流式通道发送一块部分输出。

`StreamToolCallHandler` 在 `on_tool_start` 时向 `ContextVar` 装入此次工具调用专用的写入器。此方法读取该写入器，再通过它转发 `delta`。如果运行图时没有在 `stream_mode` 中启用 `"tools"`，就没有写入器，调用会静默跳过。因此，编写工具时可以直接保留 `emit_output_delta` 调用，不必自行判断流式模式。

## 签名 {#signature}

```python
emit_output_delta(
    self,
    delta: Any,
) -> None
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `delta` | `Any` | 是 | 部分输出块。可以是任何可序列化为 JSON 的值；它会原样出现在 `tools` 通道 `tool-output-delta` 事件负载的 `"delta"` 字段中。 |
