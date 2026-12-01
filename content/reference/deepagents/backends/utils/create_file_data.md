---
source: https://reference.langchain.com/python/deepagents/backends/utils/create_file_data
title: create_file_data
kind: function
descriptionZh: 创建包含时间戳的 FileData 字典。
status: translated
qualifiedName: deepagents.backends.utils.create_file_data
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L513
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

创建带有时间戳的 `FileData` 对象。

## 签名 {#signature}

```python
create_file_data(
    content: str,
    created_at: str | None = None,
    encoding: str = 'utf-8',
) -> FileData
```

## 参数 {#parameters}

### `content` {#content}

类型：`str`。必填。

用字符串表示的文件内容，可为纯文本或以 Base64 编码的二进制数据。

### `created_at` {#created_at}

类型：`str | None`。可选。默认值：`None`。

可选的创建时间戳，使用 ISO 格式。

### `encoding` {#encoding}

类型：`str`。可选。默认值：`'utf-8'`。

内容编码：文本用 `"utf-8"`，二进制数据用 `"base64"`。

## 返回值 {#returns}

`FileData`

包含内容、编码和时间戳的 `FileData` 字典。

## 相关指南 {#related-docs}

- [记忆](https://docs.langchain.com/oss/python/deepagents/memory)
