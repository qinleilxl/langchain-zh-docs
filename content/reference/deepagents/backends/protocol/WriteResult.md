---
source: https://reference.langchain.com/python/deepagents/backends/protocol/WriteResult
title: WriteResult
kind: class
descriptionZh: 后端 write 操作的结果。
qualifiedName: deepagents.backends.protocol.WriteResult
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L277
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

后端 `write` 操作的结果。

## 签名 {#signature}

```python
WriteResult(
    self,
    error: str | None = None,
    path: str | None = None,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    error: str | None = None,
    path: str | None = None,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-error-0"></span>[`error`](https://reference.langchain.com/python/deepagents/backends/protocol/WriteResult/error)：失败时的错误消息；成功时为 `None`。

  ```python
  error: str | None = None
  ```

- <span id="member-path-1"></span>[`path`](https://reference.langchain.com/python/deepagents/backends/protocol/WriteResult/path)：写入文件的绝对路径；失败时为 `None`。

  ```python
  path: str | None = None
  ```

## 示例 {#examples}

```pycon
>>> WriteResult(path="/f.txt")
>>> WriteResult(error="File exists")
```
