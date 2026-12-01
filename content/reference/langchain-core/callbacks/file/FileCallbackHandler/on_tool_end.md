---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/on_tool_end"
title: "on_tool_end"
qualifiedName: "langchain_core.callbacks.file.FileCallbackHandler.on_tool_end"
descriptionZh: "处理工具结束事件，写入工具输出，可选择添加前缀。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/file.py#L208"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

处理工具结束事件，写入工具输出，可选择添加前缀。

## 签名 {#signature}

```python
def on_tool_end(
    self,
    output: str,
    color: str | None = None,
    observation_prefix: str | None = None,
    llm_prefix: str | None = None,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="output"></span>`output` | `str` | 是 | 要写入的工具输出。 |
| <span id="color"></span>`color` | `str \| None` | 否 | 覆盖本次输出的颜色。传入 `None` 时使用 `self.color`。默认值：`None`。 |
| <span id="observation_prefix"></span>`observation_prefix` | `str \| None` | 否 | 写在输出之前的可选前缀。默认值：`None`。 |
| <span id="llm_prefix"></span>`llm_prefix` | `str \| None` | 否 | 写在输出之后的可选前缀。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
