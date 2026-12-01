---
source: https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage/coerce_args
title: coerce_args
kind: method
descriptionZh: 将模型参数转换为正确的类型。
qualifiedName: langchain_core.messages.tool.ToolMessage.coerce_args
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py#L90
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将模型参数转换为正确的类型。

## 签名 {#signature}

```python
@classmethod
def coerce_args(cls, values: dict[str, Any]) -> dict[str, Any]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="values"></span>`values` | `dict[str, Any]` | 是 | 模型参数。 |
