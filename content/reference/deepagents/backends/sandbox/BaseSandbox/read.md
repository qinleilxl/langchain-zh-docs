---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/read
title: read
kind: method
descriptionZh: 在沙箱端按行分页读取文件内容。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.read
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1713
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

在沙箱端按行分页读取文件内容。

通过 `execute()` 运行 Python 脚本读取文件并判断编码。对文本文件，只传输请求的那一页；为避免后端的标准输出或日志传输失败，文本输出以约 500 KiB 为上限。超过上限时返回截断内容，并提示更改 `offset` 或缩小 `limit` 继续读取。

非 UTF-8 的二进制文件以 Base64 编码返回，不分页。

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

- <span id="file_path"></span>`file_path`：以 `/` 开头的绝对文件路径。
- <span id="offset"></span>`offset`：开始读取的行偏移量，从 0 起算。 仅适用于文本，负值按文件开头处理。
- <span id="limit"></span>`limit`：最多读取的行数。 仅适用于有内容的文本文件。非正数返回空内容，不提供分页元数据；空文件总会返回空文件提示。

## 返回值 {#returns}

返回 `ReadResult`。成功时在 `file_data` 中提供数据，失败时在 `error` 中提供错误。
