---
source: https://reference.langchain.com/python/deepagents/backends/protocol/EditResult
title: EditResult
kind: class
descriptionZh: 后端 edit 操作的结果。
qualifiedName: deepagents.backends.protocol.EditResult
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L294
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

后端 `edit` 操作的结果。

## 签名 {#signature}

```python
EditResult(
    self,
    error: str | None = None,
    path: str | None = None,
    occurrences: int | None = None,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    error: str | None = None,
    path: str | None = None,
    occurrences: int | None = None,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-error-0"></span>[`error`](https://reference.langchain.com/python/deepagents/backends/protocol/EditResult/error)：失败时的错误消息；成功时为 `None`。

  ```python
  error: str | None = None
  ```

- <span id="member-path-1"></span>[`path`](https://reference.langchain.com/python/deepagents/backends/protocol/EditResult/path)：所编辑文件的绝对路径；失败时为 `None`。

  ```python
  path: str | None = None
  ```

- <span id="member-occurrences-2"></span>[`occurrences`](https://reference.langchain.com/python/deepagents/backends/protocol/EditResult/occurrences)：实际替换的次数；失败时为 `None`。

  ```python
  occurrences: int | None = None
  ```

## 示例 {#examples}

```pycon
>>> EditResult(path="/f.txt", occurrences=1)
>>> EditResult(error="File not found")
```
