---
source: https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult
title: ReadResult
kind: class
descriptionZh: 后端读取操作的结果。
qualifiedName: deepagents.backends.protocol.ReadResult
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L203
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

后端读取操作的结果。

## 签名 {#signature}

```python
ReadResult(
    self,
    error: str | None = None,
    file_data: FileData | None = None,
    total_lines: int | None = None,
    start_line: int | None = None,
    end_line: int | None = None,
    next_offset: int | None = None,
    no_lines_requested: bool = False,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    error: str | None = None,
    file_data: FileData | None = None,
    total_lines: int | None = None,
    start_line: int | None = None,
    end_line: int | None = None,
    next_offset: int | None = None,
    no_lines_requested: bool = False,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-error-0"></span>[`error`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult/error)：失败时的错误消息；成功时为 `None`。

  ```python
  error: str | None = None
  ```

- <span id="member-file_data-1"></span>[`file_data`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult/file_data)：成功时包含 [`FileData`](https://reference.langchain.com/python/deepagents/backends/protocol/FileData)，失败时为 `None`。

  ```python
  file_data: FileData | None = None
  ```

- <span id="member-total_lines-2"></span>[`total_lines`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult/total_lines)：后端能确定时，提供源文件的总行数。

  ```python
  total_lines: int | None = None
  ```

- <span id="member-start_line-3"></span>[`start_line`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult/start_line)：`file_data` 中返回的首行在源文件里的行号，从 1 开始。

  ```python
  start_line: int | None = None
  ```

- <span id="member-end_line-4"></span>[`end_line`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult/end_line)：`file_data` 中返回的末行在源文件里的行号，从 1 开始。

  ```python
  end_line: int | None = None
  ```

- <span id="member-next_offset-5"></span>[`next_offset`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult/next_offset)：源文件中下一条未读行的偏移量，从 0 开始。

  ```python
  next_offset: int | None = None
  ```

- <span id="member-no_lines_requested-6"></span>[`no_lines_requested`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult/no_lines_requested)：后端因 `limit` 不大于零而未查看文件时设为 `True`。中间件可借此区分未读取的范围和经读取确认为空的文件：两种情况的内容都为空，而且都没有分页元数据。

  ```python
  no_lines_requested: bool = False
  ```

## 异常 {#raises}

构造时会校验分页字段，不一致时抛出 `ValueError`。

- `start_line` 与 `end_line` 必须成对设置，且满足 `1 <= start_line <= end_line`。
- 只有设置了这两个行号，才能设置 `total_lines` 或 `next_offset`。若设置总行数，它不能小于 `end_line`。下一次读取以从 0 开始的偏移量接续，因此如设置 `next_offset`，它必须等于从 1 开始计数的 `end_line`，避免跳过未展示的行。
- `no_lines_requested` 为 `True` 时，不能同时设置 `error` 或任何分页字段。
