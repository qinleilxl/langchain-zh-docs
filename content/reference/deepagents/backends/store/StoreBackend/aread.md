---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/aread
title: aread
kind: method
descriptionZh: read() 的异步版本。
qualifiedName: deepagents.backends.store.StoreBackend.aread
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L401
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`read()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/read) 的异步版本。

直接调用存储的异步 `aget()`，避免在异步上下文中使用同步存储接口。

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
- <span id="offset"></span>`offset`：开始读取的行偏移量，从 0 起算。
- <span id="limit"></span>`limit`：最多读取的行数。

## 返回值 {#returns}

返回 `ReadResult`，成功时在 `file_data` 中包含所请求的原始内容，失败时提供 `error`。文本的行号由中间件添加。
