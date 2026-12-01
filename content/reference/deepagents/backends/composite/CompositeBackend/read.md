---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/read
title: read
kind: method
descriptionZh: 按路径选择后端，读取指定的文件内容。
qualifiedName: deepagents.backends.composite.CompositeBackend.read
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L391
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

按路径选择后端，读取指定的文件内容。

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

返回选定后端提供的 `ReadResult`。
