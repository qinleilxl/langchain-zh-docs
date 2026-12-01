---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/documents/base/Blob/from_path"
title: "from_path"
qualifiedName: "langchain_core.documents.base.Blob.from_path"
descriptionZh: "通过类路径对象引用 Blob 的来源文件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L213"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

通过类路径对象引用 Blob 的来源文件。

## 签名 {#signature}

```python
def from_path(
    cls,
    path: PathLike,
    *,
    encoding: str = 'utf-8',
    mime_type: str | None = None,
    guess_type: bool = True,
    metadata: dict[Any, Any] | None = None,
) -> Blob:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="path"></span>`path` | `PathLike` | 是 | 要读取的文件的类路径对象。 |
| <span id="encoding"></span>`encoding` | `str` | 否 | 将字节解码为字符串时使用的编码。默认值：`'utf-8'`。 |
| <span id="mime_type"></span>`mime_type` | `str \| None` | 否 | 若指定，则用作数据的 MIME 类型。默认值：`None`。 |
| <span id="guess_type"></span>`guess_type` | `bool` | 否 | 如果为 `True` 且未指定 MIME 类型，则根据文件扩展名推断类型。默认值：`True`。 |
| <span id="metadata"></span>`metadata` | `dict[Any, Any] \| None` | 否 | 要与 `Blob` 关联的元数据。默认值：`None`。 |

## 返回值 {#returns}

`Blob`

`Blob` 实例。

该方法只保存对文件的引用。文件内容到调用相应的读取方法时才加载。
