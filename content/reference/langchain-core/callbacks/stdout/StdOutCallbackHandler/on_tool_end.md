---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler/on_tool_end"
title: "on_tool_end"
qualifiedName: "langchain_core.callbacks.stdout.StdOutCallbackHandler.on_tool_end"
descriptionZh: "如果还不是最后一个动作，则打印观察结果。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/stdout.py#L69"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

如果还不是最后一个动作，则打印观察结果。

## 签名 {#signature}

```python
def on_tool_end(
    self,
    output: Any,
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
| <span id="output"></span>`output` | `Any` | 是 | 要打印的输出。 |
| <span id="color"></span>`color` | `str \| None` | 否 | 输出文本所用的颜色。默认值：`None`。 |
| <span id="observation_prefix"></span>`observation_prefix` | `str \| None` | 否 | 观察结果的前缀。默认值：`None`。 |
| <span id="llm_prefix"></span>`llm_prefix` | `str \| None` | 否 | LLM 输出的前缀。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
