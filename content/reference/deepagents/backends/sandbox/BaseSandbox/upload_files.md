---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/upload_files
title: upload_files
kind: method
descriptionZh: 将多个文件上传到沙箱。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.upload_files
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L2160
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

将多个文件上传到沙箱。具体子类必须支持部分成功：逐文件捕获异常，并在相应的 `FileUploadResponse` 中报告错误。只要具有目标目录的写入权限，上传实现就应确保父目录存在。

## 签名 {#signature}

```python
def upload_files(self, files: list[tuple[str, bytes]]) -> list[FileUploadResponse]: ...
```

## 参数 {#parameters}

- <span id="files"></span>`files`：要上传的 `(path, content)` 元组列表，其中 `content` 是字节串。

## 返回值 {#returns}

返回每个文件相应的 `FileUploadResponse`。
