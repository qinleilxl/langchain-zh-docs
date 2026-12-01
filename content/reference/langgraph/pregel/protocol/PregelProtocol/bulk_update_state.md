---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/bulk_update_state
title: bulk_update_state
kind: method
descriptionZh: 批量更新图状态的抽象接口。
qualifiedName: langgraph.pregel.protocol.PregelProtocol.bulk_update_state
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L77
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

批量更新图状态的抽象接口。

## 签名 {#signature}

```python
def bulk_update_state(
    self,
    config: RunnableConfig,
    updates: Sequence[Sequence[StateUpdate]],
) -> RunnableConfig: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：标识要更新的线程及可选起始检查点的配置。
- <span id="updates"></span>`updates`：按超步分组的状态更新序列。

## 返回值 {#returns}

更新后的 `RunnableConfig`，可用于引用最后写入的检查点。

## 说明 {#description}

这是抽象方法。参见本地运行时的 [`bulk_update_state()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/bulk_update_state) 了解其具体行为。
