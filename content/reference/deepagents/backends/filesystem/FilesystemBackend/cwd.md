---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/cwd
title: cwd
kind: property
descriptionZh: 该后端解析相对路径使用的根目录。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.cwd
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L179
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

该后端解析相对路径使用的根目录。指定 `root_dir` 时保存解析后的 `Path`；未指定时使用初始化时的当前工作目录。

## 初始化赋值 {#signature}

```python
self.cwd = Path(root_dir).resolve() if root_dir else Path.cwd()
```
