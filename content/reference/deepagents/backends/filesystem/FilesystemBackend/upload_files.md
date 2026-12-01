---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/upload_files
title: upload_files
kind: method
descriptionZh: 将多个文件上传到文件系统。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.upload_files
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L1464
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

将多个文件上传到文件系统。

## 签名 {#signature}

```python
def upload_files(self, files: list[tuple[str, bytes]]) -> list[FileUploadResponse]: ...
```

## 参数 {#parameters}

- <span id="files"></span>`files`：要上传的 `(path, content)` 元组列表，其中 `content` 是字节串。

## 返回值 {#returns}

返回 `FileUploadResponse` 列表，与输入文件按原顺序一一对应。
