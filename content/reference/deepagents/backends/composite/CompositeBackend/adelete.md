---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/adelete
title: adelete
kind: method
descriptionZh: delete() 的异步版本。
qualifiedName: deepagents.backends.composite.CompositeBackend.adelete
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L803
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`delete()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/delete) 的异步版本。

## 签名 {#signature}

```python
async def adelete(self, file_path: str) -> DeleteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：以 `/` 开头的绝对文件路径。

## 返回值 {#returns}

成功时返回包含原始路径的 `DeleteResult`；失败时返回错误。
