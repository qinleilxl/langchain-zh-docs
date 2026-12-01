---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/aget_state
title: aget_state
kind: method
descriptionZh: 异步读取图的状态快照。
qualifiedName: langgraph.pregel.protocol.PregelProtocol.aget_state
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L52
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步读取图的状态快照。未指定 `checkpoint_id` 时读取当前状态；指定后读取对应检查点。

## 签名 {#signature}

```python
async def aget_state(
    self, config: RunnableConfig, *, subgraphs: bool = False
) -> StateSnapshot: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：用于定位运行线程及可选检查点的配置，通常在 `configurable` 中提供 `thread_id`。
- <span id="subgraphs"></span>`subgraphs`：是否在快照中进一步展开子图的状态，默认不展开。

## 返回值 {#returns}

一个 `StateSnapshot`，包含状态值、后续节点及相关任务信息。

## 说明 {#description}

这是抽象方法。参见本地运行时的 [`aget_state()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aget_state) 了解其具体行为。
