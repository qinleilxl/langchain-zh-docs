---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncRunManager/on_text"
title: "on_text"
qualifiedName: "langchain_core.callbacks.manager.AsyncRunManager.on_text"
descriptionZh: "收到文本时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L620"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

收到文本时调用。

## 签名 {#signature}

```python
async def on_text(
    self,
    text: str,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="text"></span>`text` | `str` | 是 | 收到的文本。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
