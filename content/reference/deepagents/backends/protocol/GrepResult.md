---
source: https://reference.langchain.com/python/deepagents/backends/protocol/GrepResult
title: GrepResult
kind: class
descriptionZh: 后端 grep 操作的结果。
qualifiedName: deepagents.backends.protocol.GrepResult
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L343
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

后端 `grep` 操作的结果。

## 签名 {#signature}

```python
GrepResult(
    self,
    error: str | None = None,
    matches: list[GrepMatch] | None = None,
    truncated: bool = False,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    error: str | None = None,
    matches: list[GrepMatch] | None = None,
    truncated: bool = False,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-error-0"></span>[`error`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepResult/error)：失败时的错误消息；成功时为 `None`。

  ```python
  error: str | None = None
  ```

- <span id="member-matches-1"></span>[`matches`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepResult/matches)：匹配项对应的 [`GrepMatch`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepMatch) 字典列表。正常完成时返回匹配项；搜索提前停止时返回已找到的部分。只有无法返回结果的失败才为 `None`。

  ```python
  matches: list["GrepMatch"] | None = None
  ```

- <span id="member-truncated-2"></span>[`truncated`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepResult/truncated)：搜索是否提前结束，例如达到时间上限。为 `True` 时，`matches` 中的结果仍然有效，但不完整。

  ```python
  truncated: bool = False
  ```
