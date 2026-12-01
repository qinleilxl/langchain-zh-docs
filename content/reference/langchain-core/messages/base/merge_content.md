---
source: https://reference.langchain.com/python/langchain-core/messages/base/merge_content
title: merge_content
kind: function
descriptionZh: 合并多段消息内容。
qualifiedName: langchain_core.messages.base.merge_content
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L365
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

合并多段消息内容。

## 签名 {#signature}

```python
def merge_content(
    first_content: str | list[str | dict[Any, Any]],
    *contents: str | list[str | dict[Any, Any]],
) -> str | list[str | dict[Any, Any]]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="first_content"></span>`first_content` | `str \| list[str \| dict[Any, Any]]` | 是 | 第一段 `content`，可以是字符串或列表。 |
| <span id="contents"></span>`contents` | `str \| list[str \| dict[Any, Any]]` | 否 | 其余 `content`，可以是字符串或列表。 默认值：`()`。 |

## 返回值 {#returns}

`str | list[str | dict[Any, Any]]`

合并后的内容。
