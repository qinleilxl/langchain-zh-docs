---
source: https://reference.langchain.com/python/langchain-core/language_models/_utils/ParsedDataUri
title: ParsedDataUri
kind: class
descriptionZh: 解析后的数据 URI，由来源类型、MIME 类型和数据负载组成。
qualifiedName: langchain_core.language_models._utils.ParsedDataUri
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/_utils.py#L99
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

解析后的数据 URI，由来源类型、MIME 类型和数据负载组成。

## 签名 {#signature}

```python
class ParsedDataUri(TypedDict):
    source_type: Literal['base64']
    data: str
    mime_type: str
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    source_type: Literal['base64'],
    data: str,
    mime_type: str,
)
```

| 名称 | 类型 |
| --- | --- |
| `source_type` | `Literal['base64']` |
| `data` | `str` |
| `mime_type` | `str` |

## 属性 {#properties}

- <span id="member-source_type-0"></span>[`source_type: Literal['base64']`](https://reference.langchain.com/python/langchain-core/language_models/_utils/ParsedDataUri/source_type)
- <span id="member-data-1"></span>[`data: str`](https://reference.langchain.com/python/langchain-core/language_models/_utils/ParsedDataUri/data)
- <span id="member-mime_type-2"></span>[`mime_type: str`](https://reference.langchain.com/python/langchain-core/language_models/_utils/ParsedDataUri/mime_type)
