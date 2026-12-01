---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/max_file_size_bytes
title: max_file_size_bytes
kind: property
descriptionZh: 部分操作适用的文件大小上限，以字节计。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.max_file_size_bytes
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L181
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

部分操作适用的文件大小上限，以字节计。初始化时以 `max_file_size_mb * 1024 * 1024` 计算，例如 Python 实现的 grep 会跳过超过此上限的文件。

## 初始化赋值 {#signature}

```python
self.max_file_size_bytes = max_file_size_mb * 1024 * 1024
```
