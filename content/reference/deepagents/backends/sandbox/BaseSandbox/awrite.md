---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/awrite
title: awrite
kind: method
descriptionZh: write() 的异步版本。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.awrite
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1813
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`write()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/write) 的异步版本。

通过 `aexecute()` 准备路径，通过 `aupload_files()` 写入内容。

## 签名 {#signature}

```python
async def awrite(self, file_path: str, content: str) -> WriteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：以 `/` 开头的绝对文件路径。
- <span id="content"></span>`content`：要写入的 UTF-8 文本。

## 返回值 {#returns}

返回 `WriteResult`。成功时提供 `path`，失败时提供 `error`。
