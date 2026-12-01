---
source: https://reference.langchain.com/python/deepagents/backends/protocol/FileUploadResponse
title: FileUploadResponse
kind: class
descriptionZh: 单个文件上传操作的结果。
qualifiedName: deepagents.backends.protocol.FileUploadResponse
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L97
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

单个文件上传操作的结果。

批量操作允许部分成功。对某些可恢复的失败，使用标准错误值，方便大语言模型识别并处理文件操作的问题。

## 签名 {#signature}

```python
FileUploadResponse(
    self,
    path: str,
    error: FileOperationError | str | None = None,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    path: str,
    error: FileOperationError | str | None = None,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-path-0"></span>[`path`](https://reference.langchain.com/python/deepagents/backends/protocol/FileUploadResponse/path)：请求中的文件路径。处理批量结果时可用它对应原请求，也便于提供清楚的错误消息。

  ```python
  path: str
  ```

- <span id="member-error-1"></span>[`error`](https://reference.langchain.com/python/deepagents/backends/protocol/FileUploadResponse/error)：成功时为 `None`。已知且可恢复的错误使用 [`FileOperationError`](https://reference.langchain.com/python/deepagents/backends/protocol/FileOperationError) 中的标准值；其他失败使用后端自己的错误字符串。

  ```python
  error: FileOperationError | str | None = None
  ```

## 示例 {#examples}

```pycon
>>> # Success
>>> FileUploadResponse(path="/app/data.txt", error=None)
>>> # Failure
>>> FileUploadResponse(path="/readonly/file.txt", error="permission_denied")
```
