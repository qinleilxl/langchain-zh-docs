---
source: https://reference.langchain.com/python/deepagents/backends/protocol/FileData
title: FileData
kind: class
descriptionZh: 用于保存文件内容及其元数据的数据结构。
qualifiedName: deepagents.backends.protocol.FileData
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L187
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

用于保存文件内容及其元数据的数据结构。

## 签名 {#signature}

```python
FileData()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    content: str,
    encoding: str,
    created_at: NotRequired[str],
    modified_at: NotRequired[str],
)
```

## 字段与属性 {#properties}

- <span id="member-content-0"></span>[`content`](https://reference.langchain.com/python/deepagents/backends/protocol/FileData/content)：字符串形式的文件内容，可以是 UTF-8 文本，也可以是 Base64 编码的二进制数据。

  ```python
  content: str
  ```

- <span id="member-encoding-1"></span>[`encoding`](https://reference.langchain.com/python/deepagents/backends/protocol/FileData/encoding)：内容编码：文本为 `"utf-8"`，二进制数据为 `"base64"`。

  ```python
  encoding: str
  ```

- <span id="member-created_at-2"></span>[`created_at`](https://reference.langchain.com/python/deepagents/backends/protocol/FileData/created_at)：文件创建时间，采用 ISO 8601 格式。

  ```python
  created_at: NotRequired[str]
  ```

- <span id="member-modified_at-3"></span>[`modified_at`](https://reference.langchain.com/python/deepagents/backends/protocol/FileData/modified_at)：文件最后修改时间，采用 ISO 8601 格式。

  ```python
  modified_at: NotRequired[str]
  ```
