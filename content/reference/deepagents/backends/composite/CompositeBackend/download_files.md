---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/download_files
title: download_files
kind: method
descriptionZh: 按后端分组批量下载文件。
qualifiedName: deepagents.backends.composite.CompositeBackend.download_files
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L950
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

按后端分组批量下载文件。每组只调用对应后端的 `download_files()` 一次，再按输入顺序合并结果。

## 签名 {#signature}

```python
def download_files(self, paths: list[str]) -> list[FileDownloadResponse]: ...
```

## 参数 {#parameters}

- <span id="paths"></span>`paths`：要下载的文件路径列表。

## 返回值 {#returns}

返回 `FileDownloadResponse` 列表，与输入路径按原顺序一一对应。
