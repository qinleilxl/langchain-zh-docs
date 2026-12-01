---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/aupload_files
title: aupload_files
kind: method
descriptionZh: upload_files() 的异步版本。
qualifiedName: deepagents.backends.composite.CompositeBackend.aupload_files
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L920
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/upload_files) 的异步版本。

## 签名 {#signature}

```python
async def aupload_files(self, files: list[tuple[str, bytes]]) -> list[FileUploadResponse]: ...
```

## 参数 {#parameters}

- <span id="files"></span>`files`：要上传的 `(path, content)` 元组列表，其中 `content` 是字节串。

## 返回值 {#returns}

返回 `FileUploadResponse` 列表，与输入文件按原顺序一一对应。
