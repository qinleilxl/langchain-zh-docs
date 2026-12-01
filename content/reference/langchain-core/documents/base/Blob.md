---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/documents/base/Blob"
title: "Blob"
qualifiedName: "langchain_core.documents.base.Blob"
descriptionZh: "用于文档加载和文件处理的原始数据抽象。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L59"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于文档加载和文件处理的原始数据抽象。

表示内存中的原始字节或文本，也可引用文件。文档加载器主要用它来分离数据加载和解析。

设计参考了 [Mozilla 的 `Blob`](https://developer.mozilla.org/en-US/docs/Web/API/Blob)。

<details open>
<summary>用内存数据初始化 Blob</summary>

```python
from langchain_core.documents import Blob

blob = Blob.from_data("Hello, world!")

# Read the blob as a string
print(blob.as_string())

# Read the blob as bytes
print(blob.as_bytes())

# Read the blob as a byte stream
with blob.as_bytes_io() as f:
    print(f.read())
```

</details>

<details>
<summary>从内存加载数据，并指定 MIME 类型和元数据</summary>

```python
from langchain_core.documents import Blob

blob = Blob.from_data(
    data="Hello, world!",
    mime_type="text/plain",
    metadata={"source": "https://example.com"},
)
```

</details>

<details>
<summary>从文件加载 Blob</summary>

```python
from langchain_core.documents import Blob

blob = Blob.from_path("path/to/file.txt")

# Read the blob as a string
print(blob.as_string())

# Read the blob as bytes
print(blob.as_bytes())

# Read the blob as a byte stream
with blob.as_bytes_io() as f:
    print(f.read())
```

</details>

## 签名 {#signature}

```python
Blob(*args: Any, **kwargs: Any)
```

## 继承关系 {#extends}

- `BaseMedia`

上游示例原样保留。此版本中的 `Blob` 位于 `langchain_core.documents.base`，不会从 `langchain_core.documents` 重新导出。运行示例时请从 `langchain_core.documents.base` 导入。第一段示例还需要将字节而不是字符串传给 `from_data()`，才能使用 `as_bytes_io()`。

## 属性 {#properties}

- <span id="member-data-0"></span>[`data`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/data)：与 `Blob` 对象关联的原始数据。
- <span id="member-mimetype-1"></span>[`mimetype`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/mimetype)：数据的 MIME 类型，与文件扩展名不同。
- <span id="member-encoding-2"></span>[`encoding`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/encoding)：将字节解码为字符串时使用的编码。
- <span id="member-path-3"></span>[`path`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/path)：找到原始内容的位置。
- <span id="member-model_config-4"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/model_config)：Blob 的 Pydantic 配置：允许任意类型，实例创建后不可变。
- <span id="member-source-5"></span>[`source`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/source)：已知时以字符串形式给出 Blob 的来源位置，未知时为 `None`。

## 方法 {#methods}

- <span id="member-check_blob_is_valid-0"></span>[`check_blob_is_valid()`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/check_blob_is_valid)：确认提供了数据或路径中的至少一项。
- <span id="member-as_string-1"></span>[`as_string()`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/as_string)：将数据读取为字符串。
- <span id="member-as_bytes-2"></span>[`as_bytes()`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/as_bytes)：将数据读取为字节。
- <span id="member-as_bytes_io-3"></span>[`as_bytes_io()`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/as_bytes_io)：将数据读取为字节流。
- <span id="member-from_path-4"></span>[`from_path()`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/from_path)：通过类路径对象引用 Blob 的来源文件。
- <span id="member-from_data-5"></span>[`from_data()`](https://reference.langchain.com/python/langchain-core/documents/base/Blob/from_data)：用内存数据初始化 `Blob`。

## 继承的成员 {#inherited-members}

### `BaseMedia`

- <span id="inherited-BaseMedia-id-0"></span>[`id`](https://reference.langchain.com/python/langchain-core/documents/base/BaseMedia/id)
- <span id="inherited-BaseMedia-metadata-1"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/documents/base/BaseMedia/metadata)

### `Serializable`

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-3"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)

## 相关指南 {#related-docs}

- [Google Cloud Document AI 集成](https://docs.langchain.com/oss/python/integrations/document_transformers/google_docai)
