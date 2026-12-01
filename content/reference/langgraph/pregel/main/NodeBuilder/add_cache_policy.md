---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/add_cache_policy
title: add_cache_policy
kind: method
descriptionZh: 设置节点结果的缓存策略，替换此前通过构建器设置的策略。
qualifiedName: langgraph.pregel.main.NodeBuilder.add_cache_policy
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L360
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

设置节点结果的缓存策略，替换此前通过构建器设置的策略。

## 签名 {#signature}

```python
def add_cache_policy(self, policy: CachePolicy) -> Self: ...
```

## 参数 {#parameters}

- <span id="policy"></span>`policy`：要应用的 `CachePolicy`。

## 返回值 {#returns}

当前构建器，可继续链式调用。
