---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/read
title: read
kind: method
descriptionZh: 读取存储中文件的指定行范围。
qualifiedName: deepagents.backends.store.StoreBackend.read
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L366
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

读取存储中文件的指定行范围。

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
- <span id="offset"></span>`offset`：开始读取的行偏移量，从 0 起算。
- <span id="limit"></span>`limit`：最多读取的行数。

## 返回值 {#returns}

返回 `ReadResult`，成功时在 `file_data` 中包含所请求的原始内容，失败时提供 `error`。文本的行号由中间件添加。
