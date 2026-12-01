---
source: https://reference.langchain.com/python/deepagents/backends/protocol/LsResult
title: LsResult
kind: class
descriptionZh: 后端 ls 操作的结果。
qualifiedName: deepagents.backends.protocol.LsResult
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L330
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

后端 `ls` 操作的结果。

## 签名 {#signature}

```python
LsResult(
    self,
    error: str | None = None,
    entries: list[FileInfo] | None = None,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    error: str | None = None,
    entries: list[FileInfo] | None = None,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-error-0"></span>[`error`](https://reference.langchain.com/python/deepagents/backends/protocol/LsResult/error)：失败时的错误消息；成功时为 `None`。

  ```python
  error: str | None = None
  ```

- <span id="member-entries-1"></span>[`entries`](https://reference.langchain.com/python/deepagents/backends/protocol/LsResult/entries)：成功时返回由 [`FileInfo`](https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo) 字典组成的文件条目列表，失败时为 `None`。

  ```python
  entries: list["FileInfo"] | None = None
  ```
