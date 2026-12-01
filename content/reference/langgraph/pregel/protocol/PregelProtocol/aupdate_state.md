---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/aupdate_state
title: aupdate_state
kind: method
descriptionZh: 异步更新图状态，把这次写入视作指定节点的输出。
qualifiedName: langgraph.pregel.protocol.PregelProtocol.aupdate_state
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L99
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步更新图状态，把这次写入视作指定节点的输出。底层将其作为只含一项更新的超步处理。

## 签名 {#signature}

```python
async def aupdate_state(
    self,
    config: RunnableConfig,
    values: dict[str, Any] | Any | None,
    as_node: str | None = None,
) -> RunnableConfig: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：标识要更新的线程及可选起始检查点的配置。
- <span id="values"></span>`values`：要写入的新值，遵循该节点的写入逻辑。
- <span id="as_node"></span>`as_node`：将此次更新视为该节点产生的写入。若省略且能唯一推断，则使用最后更新状态的节点。

## 返回值 {#returns}

更新后的 `RunnableConfig`，可用于引用新检查点。

## 说明 {#description}

这是抽象方法。参见本地运行时的 [`aupdate_state()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aupdate_state) 了解其具体行为。
