---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/ls
title: ls
kind: method
descriptionZh: 列出指定目录直接包含的文件和子目录，不递归。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.ls
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L287
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

列出指定目录直接包含的文件和子目录，不递归。

## 签名 {#signature}

```python
def ls(self, path: str) -> LsResult: ...
```

## 参数 {#parameters}

- <span id="path"></span>`path`：以 `/` 开头的绝对目录路径。

## 返回值 {#returns}

返回 `LsResult`。成功时在 `entries` 中列出条目；目录路径以 `/` 结尾，且 `is_dir=True`。

路径不存在时，`error` 为 `Path '<path>': path_not_found`；目标为文件时，`error` 为 `Path '<path>': not_a_directory`。这两种情况下均为 `entries=None`。空目录则返回 `error=None` 和 `entries=[]`。
