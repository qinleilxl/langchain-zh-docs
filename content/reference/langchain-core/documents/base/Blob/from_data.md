---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/documents/base/Blob/from_data"
title: "from_data"
qualifiedName: "langchain_core.documents.base.Blob.from_data"
descriptionZh: "用内存数据初始化 `Blob`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L250"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用内存数据初始化 `Blob`。

## 签名 {#signature}

```python
def from_data(
    cls,
    data: str | bytes,
    *,
    encoding: str = 'utf-8',
    mime_type: str | None = None,
    path: str | None = None,
    metadata: dict[Any, Any] | None = None,
) -> Blob:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="data"></span>`data` | `str \| bytes` | 是 | 与 `Blob` 关联的内存数据。 |
| <span id="encoding"></span>`encoding` | `str` | 否 | 将字节解码为字符串时使用的编码。默认值：`'utf-8'`。 |
| <span id="mime_type"></span>`mime_type` | `str \| None` | 否 | 若指定，则用作数据的 MIME 类型。默认值：`None`。 |
| <span id="path"></span>`path` | `str \| None` | 否 | 若指定，则用作数据来源。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `dict[Any, Any] \| None` | 否 | 要与 `Blob` 关联的元数据。默认值：`None`。 |

## 返回值 {#returns}

`Blob`

`Blob` 实例。
