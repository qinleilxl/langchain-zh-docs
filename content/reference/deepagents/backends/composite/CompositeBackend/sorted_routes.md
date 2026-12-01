---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/sorted_routes
title: sorted_routes
kind: property
descriptionZh: 按前缀长度降序排列的 (prefix, backend) 列表。
qualifiedName: deepagents.backends.composite.CompositeBackend.sorted_routes
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L281
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

按前缀长度降序排列的 `(prefix, backend)` 列表。较长的前缀先匹配。

## 初始化赋值 {#signature}

```python
self.sorted_routes = sorted(routes.items(), key=lambda x: len(x[0]), reverse=True)
```
