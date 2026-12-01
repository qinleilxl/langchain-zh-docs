---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/download_files
title: download_files
kind: method
descriptionZh: 从文件系统下载多个文件。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.download_files
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L1499
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

从文件系统下载多个文件。非普通文件（例如 FIFO 或设备文件）会以 `file_not_found` 报告失败，与 `read()` 一致。

## 签名 {#signature}

```python
def download_files(self, paths: list[str]) -> list[FileDownloadResponse]: ...
```

## 参数 {#parameters}

- <span id="paths"></span>`paths`：要下载的文件路径列表。

## 返回值 {#returns}

返回 `FileDownloadResponse` 列表，与输入路径按原顺序一一对应。
