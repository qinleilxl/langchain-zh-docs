---
source: https://reference.langchain.com/python/langchain-core/documents/base/Document
title: Document
kind: class
descriptionZh: 保存一段文本及其元数据。
qualifiedName: langchain_core.documents.base.Document
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L288
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

保存一段可检索的文本及其元数据。

**使用范围：** `Document` 适用于检索流程。要在对话中向模型传递文本，请使用 `langchain.messages` 中的消息类型。

## 签名 {#signature}

```python
Document(
    self,
    page_content: str,
    **kwargs: Any,
)
```

## 说明 {#description}

**示例**

```python
from langchain_core.documents import Document

document = Document(
    page_content="Hello, world!", metadata={"source": "https://example.com"}
)
```

## 继承关系 {#extends}

- `BaseMedia`

## 构造器 {#constructors}

```python
__init__(
    self,
    page_content: str,
    **kwargs: Any,
) -> None
```

| 名称 | 类型 |
| --- | --- |
| `page_content` | `str` |
| `kwargs` | `Any` |

## 属性 {#properties}

- `page_content`
- `type`

## 方法 {#methods}

- [`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/documents/base/Document/is_lc_serializable)
- [`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/documents/base/Document/get_lc_namespace)

## 字段说明 {#fields}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `page_content` | `str` | 文本内容。可按位置或按名称传给构造器。 |
| `id` | `str \| None` | 可选标识符，来自 `BaseMedia`。 |
| `metadata` | `dict` | 文档元数据，来自 `BaseMedia`。 |
| `type` | `Literal["Document"]` | 文档的类型标记。 |
