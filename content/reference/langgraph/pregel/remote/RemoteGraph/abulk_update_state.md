---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/abulk_update_state
title: abulk_update_state
kind: method
descriptionZh: 此远程实现不支持异步批量更新线程状态。
qualifiedName: langgraph.pregel.remote.RemoteGraph.abulk_update_state
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L597
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

此远程实现不支持异步批量更新线程状态。

## 签名 {#signature}

```python
async def abulk_update_state(
    self,
    config: RunnableConfig,
    updates: list[tuple[dict[str, Any] | None, str | None]],
) -> RunnableConfig: ...
```

## 参数 {#parameters}

- `config`：运行配置；合并后需在 `configurable` 中包含 `thread_id`。也可在其中指定检查点。
- `updates`：接口预留的批量更新列表，条目由状态更新值和可选节点名组成。

## 异常 {#raises}

始终引发 `NotImplementedError`，不会发出更新请求。

## 说明 {#notes}

单次状态更新可使用 [`aupdate_state()`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/aupdate_state)。
