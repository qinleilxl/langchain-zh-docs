---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/EditFileSchema
title: EditFileSchema
kind: class
descriptionZh: edit_file 工具的输入结构。
qualifiedName: deepagents.middleware.filesystem.EditFileSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L1495
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`edit_file` 工具的输入结构。

## 签名 {#signature}

```python
EditFileSchema()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-file_path-0"></span>[`file_path`](https://reference.langchain.com/python/deepagents/middleware/filesystem/EditFileSchema/file_path)（`str`）：要编辑的文件的绝对路径。不能使用相对路径。
- <span id="member-old_string-1"></span>[`old_string`](https://reference.langchain.com/python/deepagents/middleware/filesystem/EditFileSchema/old_string)（`str`）：要查找并替换的原文，必须精确匹配。除非将 `replace_all` 设为 `True`，否则它在文件中必须恰好出现一次。
- <span id="member-new_string-2"></span>[`new_string`](https://reference.langchain.com/python/deepagents/middleware/filesystem/EditFileSchema/new_string)（`str`）：替换后的文本，必须与 `old_string` 不同。
- <span id="member-replace_all-3"></span>[`replace_all`](https://reference.langchain.com/python/deepagents/middleware/filesystem/EditFileSchema/replace_all)（`bool = False`）：是否替换 `old_string` 的全部匹配项。默认 `False`，要求原文只出现一次。
