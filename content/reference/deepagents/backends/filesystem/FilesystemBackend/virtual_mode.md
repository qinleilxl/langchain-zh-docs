---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/virtual_mode
title: virtual_mode
kind: property
descriptionZh: 是否以 cwd 为虚拟根解析文件路径。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.virtual_mode
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L180
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

是否以 `cwd` 为虚拟根解析文件路径。启用时，文件操作不得超出该根目录。此设置不提供沙箱或进程隔离。

## 初始化赋值 {#signature}

```python
self.virtual_mode = virtual_mode
```
