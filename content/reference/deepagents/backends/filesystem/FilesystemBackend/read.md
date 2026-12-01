---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/read
title: read
kind: method
descriptionZh: 读取所请求的行范围内的文件内容。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.read
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L435
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

读取所请求的行范围内的文件内容。

## 签名 {#signature}

```python
def read(
    self,
    file_path: str,
    offset: int = 0,
    limit: int = 2000,
) -> ReadResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：绝对或相对文件路径。
- <span id="offset"></span>`offset`：开始读取的行偏移量，从 0 起算。 只对文本文件生效，小于 0 时从文件开头读取。
- <span id="limit"></span>`limit`：最多读取的行数。 仅对非空也非纯空白的文本生效；非正数返回空内容，不提供分页元数据。空文件或纯空白文件总会返回空文件提示；二进制文件返回完整数据。

## 返回值 {#returns}

返回 `ReadResult`，成功时在 `file_data` 中包含所请求的原始内容，失败时提供 `error`。文本的行号由中间件添加。
