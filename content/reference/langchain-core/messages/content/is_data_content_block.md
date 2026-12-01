---
source: https://reference.langchain.com/python/langchain-core/messages/content/is_data_content_block
title: is_data_content_block
kind: function
descriptionZh: 判断传入的内容块是不是数据内容块。
qualifiedName: langchain_core.messages.content.is_data_content_block
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L937
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

判断传入的内容块是不是数据内容块。

对 v0（旧式）和 v1（新式）多模态数据块都返回 `True`。

## 签名 {#signature}

```python
def is_data_content_block(block: dict[str, Any]) -> bool: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="block"></span>`block` | `dict[str, Any]` | 是 | 要检查的内容块。 |

## 返回值 {#returns}

`bool`

如果是数据内容块，则为 `True`；否则为 `False`。
