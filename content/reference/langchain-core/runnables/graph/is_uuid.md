---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/is_uuid
title: is_uuid
kind: function
descriptionZh: 检查字符串是否为有效 UUID。
qualifiedName: langchain_core.runnables.graph.is_uuid
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L52
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检查字符串是否为有效 UUID。

## 签名 {#signature}

```python
def is_uuid(value: str) -> bool:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="value"></span>`value` | `str` | 是 | 要检查的字符串。 |

## 返回值 {#returns}

`bool`

如果字符串是有效的 UUID，返回 `True`；否则返回 `False`。
