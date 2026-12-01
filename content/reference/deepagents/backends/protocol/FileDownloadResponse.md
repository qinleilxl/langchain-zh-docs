---
source: https://reference.langchain.com/python/deepagents/backends/protocol/FileDownloadResponse
title: FileDownloadResponse
kind: class
descriptionZh: 单个文件下载操作的结果。
qualifiedName: deepagents.backends.protocol.FileDownloadResponse
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L65
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

单个文件下载操作的结果。

批量操作允许部分成功。对某些可恢复的失败，使用标准错误值，方便大语言模型识别并处理文件操作的问题。

## 签名 {#signature}

```python
FileDownloadResponse(
    self,
    path: str,
    content: bytes | None = None,
    error: FileOperationError | str | None = None,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    path: str,
    content: bytes | None = None,
    error: FileOperationError | str | None = None,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-path-0"></span>[`path`](https://reference.langchain.com/python/deepagents/backends/protocol/FileDownloadResponse/path)：请求中的文件路径。处理批量结果时可用它对应原请求，也便于提供清楚的错误消息。

  ```python
  path: str
  ```

- <span id="member-content-1"></span>[`content`](https://reference.langchain.com/python/deepagents/backends/protocol/FileDownloadResponse/content)：成功时为文件的字节内容，失败时为 `None`。

  ```python
  content: bytes | None = None
  ```

- <span id="member-error-2"></span>[`error`](https://reference.langchain.com/python/deepagents/backends/protocol/FileDownloadResponse/error)：成功时为 `None`。已知且可恢复的错误使用 [`FileOperationError`](https://reference.langchain.com/python/deepagents/backends/protocol/FileOperationError) 中的标准值；其他失败使用后端自己的错误字符串。

  ```python
  error: FileOperationError | str | None = None
  ```

## 示例 {#examples}

```pycon
>>> # Success
>>> FileDownloadResponse(path="/app/config.json", content=b"{...}", error=None)
>>> # Failure
>>> FileDownloadResponse(path="/wrong/path.txt", content=None, error="file_not_found")
```
