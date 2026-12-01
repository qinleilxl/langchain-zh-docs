---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_tool_start"
title: "on_tool_start"
qualifiedName: "langchain_core.callbacks.streaming_stdout.StreamingStdOutCallbackHandler.on_tool_start"
descriptionZh: "工具开始运行时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/streaming_stdout.py#L105"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

工具开始运行时调用。

## 签名 {#signature}

```python
def on_tool_start(
    self,
    serialized: dict[str, Any],
    input_str: str,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="serialized"></span>`serialized` | `dict[str, Any]` | 是 | 工具的序列化表示。 |
| <span id="input_str"></span>`input_str` | `str` | 是 | 输入字符串。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
