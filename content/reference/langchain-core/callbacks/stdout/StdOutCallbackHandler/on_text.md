---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler/on_text"
title: "on_text"
qualifiedName: "langchain_core.callbacks.stdout.StdOutCallbackHandler.on_text"
descriptionZh: "智能体结束时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/stdout.py#L94"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

智能体结束时调用。

## 签名 {#signature}

```python
def on_text(
    self,
    text: str,
    color: str | None = None,
    end: str = '',
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="text"></span>`text` | `str` | 是 | 要打印的文本。 |
| <span id="color"></span>`color` | `str \| None` | 否 | 输出文本所用的颜色。默认值：`None`。 |
| <span id="end"></span>`end` | `str` | 否 | 在输出末尾追加的字符。默认值：`''`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
