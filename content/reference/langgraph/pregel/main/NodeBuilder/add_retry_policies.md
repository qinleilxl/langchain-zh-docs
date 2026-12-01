---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/add_retry_policies
title: add_retry_policies
kind: method
descriptionZh: 向节点追加重试策略。
qualifiedName: langgraph.pregel.main.NodeBuilder.add_retry_policies
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L355
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

向节点追加重试策略。

## 签名 {#signature}

```python
def add_retry_policies(self, *policies: RetryPolicy) -> Self: ...
```

## 参数 {#parameters}

- <span id="policies"></span>`*policies`：要追加的一个或多个 `RetryPolicy`。

## 返回值 {#returns}

当前构建器，可继续链式调用。
