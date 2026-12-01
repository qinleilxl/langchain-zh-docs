---
source: https://reference.langchain.com/python/deepagents/backends/protocol/GlobResult
title: GlobResult
kind: class
descriptionZh: 后端 glob 操作的结果。
qualifiedName: deepagents.backends.protocol.GlobResult
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L381
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

后端 `glob` 操作的结果。

## 签名 {#signature}

```python
GlobResult(
    self,
    error: str | None = None,
    matches: list[FileInfo] | None = None,
    truncated: bool = False,
    truncation_reason: GlobTruncationReason | None = None,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    error: str | None = None,
    matches: list[FileInfo] | None = None,
    truncated: bool = False,
    truncation_reason: GlobTruncationReason | None = None,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-error-0"></span>[`error`](https://reference.langchain.com/python/deepagents/backends/protocol/GlobResult/error)：失败时的错误消息；成功时为 `None`。

  ```python
  error: str | None = None
  ```

- <span id="member-matches-1"></span>[`matches`](https://reference.langchain.com/python/deepagents/backends/protocol/GlobResult/matches)：匹配文件对应的 [`FileInfo`](https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo) 字典列表。正常完成时返回匹配项；遍历提前停止时返回已找到的部分。只有无法返回结果的失败才为 `None`。

  ```python
  matches: list["FileInfo"] | None = None
  ```

- <span id="member-truncated-2"></span>[`truncated`](https://reference.langchain.com/python/deepagents/backends/protocol/GlobResult/truncated)：遍历是否提前停止，例如达到时间上限。为 `True` 时，`matches` 中的结果仍然有效，但不完整。

  ```python
  truncated: bool = False
  ```

- <span id="member-truncation_reason-3"></span>[`truncation_reason`](https://reference.langchain.com/python/deepagents/backends/protocol/GlobResult/truncation_reason)：匹配列表不完整的原因。后端能确定原因时会填入该字段；未发生截断或原因未知时为 `None`。

  ```python
  truncation_reason: GlobTruncationReason | None = None
  ```
