---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/download_files
title: download_files
kind: method
descriptionZh: 从沙箱下载多个文件。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.download_files
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L2171
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

从沙箱下载多个文件。具体子类必须支持部分成功：逐文件捕获异常，并在相应的 `FileDownloadResponse` 中报告错误。

## 签名 {#signature}

```python
def download_files(self, paths: list[str]) -> list[FileDownloadResponse]: ...
```

## 参数 {#parameters}

- <span id="paths"></span>`paths`：要下载的文件路径列表。

## 返回值 {#returns}

返回每个文件相应的 `FileDownloadResponse`。
