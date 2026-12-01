---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/set_timeout
title: set_timeout
kind: method
descriptionZh: 设置每次节点执行尝试的超时策略。
qualifiedName: langgraph.pregel.main.NodeBuilder.set_timeout
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L365
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

设置每次节点执行尝试的超时策略。

## 签名 {#signature}

```python
def set_timeout(self, timeout: float | timedelta | TimeoutPolicy | None) -> Self: ...
```

## 参数 {#parameters}

- <span id="timeout"></span>`timeout`：以秒为单位的数值、`timedelta`、完整的 `TimeoutPolicy`，或用于清除策略的 `None`。

## 返回值 {#returns}

当前构建器，可继续链式调用。
