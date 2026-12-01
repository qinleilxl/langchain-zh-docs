---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/abulk_update_state
title: abulk_update_state
kind: method
descriptionZh: 异步批量更新图状态。
qualifiedName: langgraph.pregel.main.Pregel.abulk_update_state
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L2137
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步批量更新图状态。需要先配置检查点保存器。

## 签名 {#signature}

```python
async def abulk_update_state(
    self,
    config: RunnableConfig,
    supersteps: Sequence[Sequence[StateUpdate]],
) -> RunnableConfig: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：标识要更新的线程及可选起始检查点的配置。
- <span id="supersteps"></span>`supersteps`：按顺序应用的一组超步。每个超步包含一组更新，每项为 `(values, as_node, task_id)`；可以省略 `task_id`。

## 返回值 {#returns}

更新后的 `RunnableConfig`，可用于引用最后写入的检查点。

## 异常 {#raises}

`ValueError`：未设置检查点保存器、未提供超步，或某个超步不含更新。

`InvalidUpdateError`：提供了无效更新。
