---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/aread
title: aread
kind: method
descriptionZh: read() 的异步版本。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.aread
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1750
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`read()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/read) 的异步版本。

通过 `aexecute()` 读取沙箱中的文件。

## 签名 {#signature}

```python
async def aread(
    self,
    file_path: str,
    offset: int = 0,
    limit: int = 2000,
) -> ReadResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：以 `/` 开头的绝对文件路径。
- <span id="offset"></span>`offset`：开始读取的行偏移量，从 0 起算。 仅适用于文本，负值按文件开头处理。
- <span id="limit"></span>`limit`：最多读取的行数。 仅适用于有内容的文本文件。非正数返回空内容，不提供分页元数据；空文件总会返回空文件提示。

## 返回值 {#returns}

返回 `ReadResult`。成功时在 `file_data` 中提供数据，失败时在 `error` 中提供错误。
