---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/awrite
title: awrite
kind: method
descriptionZh: write() 的异步版本。
qualifiedName: deepagents.backends.store.StoreBackend.awrite
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L451
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`write()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/write) 的异步版本。

直接调用存储的异步 `aget()` 和 `aput()`，避免在异步上下文中使用同步存储接口。

## 签名 {#signature}

```python
async def awrite(
    self,
    file_path: str,
    content: str,
) -> WriteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：以 `/` 开头的绝对文件路径。
- <span id="content"></span>`content`：要写入的文本内容。

## 返回值 {#returns}

返回包含文件路径的 `WriteResult`。
