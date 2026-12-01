---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/adelete
title: adelete
kind: method
descriptionZh: delete() 的异步版本。
qualifiedName: deepagents.backends.store.StoreBackend.adelete
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L584
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`delete()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/delete) 的异步版本。

使用存储原生的异步方法查询和删除对应条目。

## 签名 {#signature}

```python
async def adelete(self, file_path: str) -> DeleteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：要删除的文件或目录路径。

## 返回值 {#returns}

返回 `DeleteResult`。成功时包含传入的 `file_path`；若没有该路径或其下的键，则返回错误。
