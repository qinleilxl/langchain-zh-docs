---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/aget_state_history
title: aget_state_history
kind: method
descriptionZh: 异步遍历图的状态历史。
qualifiedName: langgraph.pregel.protocol.PregelProtocol.aget_state_history
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L67
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步遍历图的状态历史。

## 签名 {#signature}

```python
def aget_state_history(
    self,
    config: RunnableConfig,
    *,
    filter: dict[str, Any] | None = None,
    before: RunnableConfig | None = None,
    limit: int | None = None,
) -> AsyncIterator[StateSnapshot]: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：标识要查询的运行线程和检查点命名空间的配置。
- <span id="filter"></span>`filter`：检查点元数据必须满足的过滤条件；由检查点保存器处理。
- <span id="before"></span>`before`：只查询该配置所指检查点之前的记录。
- <span id="limit"></span>`limit`：返回的快照数量上限。

## 返回值 {#returns}

按检查点保存器返回的顺序逐项产出 `StateSnapshot`。

## 说明 {#description}

这是抽象方法。参见本地运行时的 [`aget_state_history()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aget_state_history) 了解其具体行为。
