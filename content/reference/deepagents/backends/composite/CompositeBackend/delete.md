---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/delete
title: delete
kind: method
descriptionZh: 按路径选择后端，并委托它删除文件。
qualifiedName: deepagents.backends.composite.CompositeBackend.delete
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L778
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

按路径选择后端，并委托它删除文件。

组合后端实现了此方法，因此中间件不会因缺少删除接口而隐藏 `delete` 工具。如果命中的底层后端不支持删除，`NotImplementedError` 会被转换成 `DeleteResult` 的错误结果，不向调用方抛出。

## 签名 {#signature}

```python
def delete(self, file_path: str) -> DeleteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：以 `/` 开头的绝对文件路径。

## 返回值 {#returns}

成功时返回包含原始路径的 `DeleteResult`；失败时返回错误。
