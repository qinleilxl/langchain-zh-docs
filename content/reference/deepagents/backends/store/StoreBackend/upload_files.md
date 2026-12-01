---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/upload_files
title: upload_files
kind: method
descriptionZh: 批量上传文件到存储。
qualifiedName: deepagents.backends.store.StoreBackend.upload_files
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L663
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

批量上传文件到存储。图片、PDF 等二进制文件保存为 Base64 编码字符串，文本文件保存为 UTF-8 字符串。

## 签名 {#signature}

```python
def upload_files(self, files: list[tuple[str, bytes]]) -> list[FileUploadResponse]: ...
```

## 参数 {#parameters}

- <span id="files"></span>`files`：要上传的 `(path, content)` 元组列表，其中 `content` 是字节串。

## 返回值 {#returns}

返回 `FileUploadResponse` 列表，与输入文件按原顺序一一对应。
