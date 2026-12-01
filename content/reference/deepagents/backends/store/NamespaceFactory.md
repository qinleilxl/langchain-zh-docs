---
source: https://reference.langchain.com/python/deepagents/backends/store/NamespaceFactory
title: NamespaceFactory
kind: alias
descriptionZh: StoreBackend 的命名空间工厂类型。
qualifiedName: deepagents.backends.store.NamespaceFactory
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L42
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`StoreBackend` 的命名空间工厂类型。可调用对象接收 `Runtime[Any]`，返回由字符串组成的命名空间元组，以限定文件存储操作的范围。命名空间的限制由 `StoreBackend` 在使用时检查。

## 签名 {#signature}

```python
NamespaceFactory = Callable[["Runtime[Any]"], tuple[str, ...]]
```
