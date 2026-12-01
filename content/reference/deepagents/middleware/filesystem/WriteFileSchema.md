---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/WriteFileSchema
title: WriteFileSchema
kind: class
descriptionZh: write_file 工具的输入结构。
qualifiedName: deepagents.middleware.filesystem.WriteFileSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L1487
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`write_file` 工具的输入结构。

## 签名 {#signature}

```python
WriteFileSchema()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-file_path-0"></span>[`file_path`](https://reference.langchain.com/python/deepagents/middleware/filesystem/WriteFileSchema/file_path)（`str`）：要写入的文件的绝对路径。不能使用相对路径。
- <span id="member-content-1"></span>[`content`](https://reference.langchain.com/python/deepagents/middleware/filesystem/WriteFileSchema/content)（`str`）：要写入文件的文本内容，必填。
