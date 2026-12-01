---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/ReadFileSchema
title: ReadFileSchema
kind: class
descriptionZh: read_file 工具的输入结构。
qualifiedName: deepagents.middleware.filesystem.ReadFileSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L1453
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`read_file` 工具的输入结构。

## 签名 {#signature}

```python
ReadFileSchema()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-file_path-0"></span>[`file_path`](https://reference.langchain.com/python/deepagents/middleware/filesystem/ReadFileSchema/file_path)（`str`）：要读取的文件的绝对路径。不能使用相对路径。
- <span id="member-offset-1"></span>[`offset`](https://reference.langchain.com/python/deepagents/middleware/filesystem/ReadFileSchema/offset)（`int = DEFAULT_READ_OFFSET`）：从该行开始读取，行号从 0 开始。可用于对大文件分页，默认从 0 开始。
- <span id="member-limit-2"></span>[`limit`](https://reference.langchain.com/python/deepagents/middleware/filesystem/ReadFileSchema/limit)（`int = DEFAULT_READ_LIMIT`）：最多读取的行数，可用于对大文件分页，默认 100 行。
