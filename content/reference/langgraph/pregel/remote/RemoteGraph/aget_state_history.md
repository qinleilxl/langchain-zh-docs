---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/aget_state_history
title: aget_state_history
kind: method
descriptionZh: 异步遍历线程的历史状态快照。
qualifiedName: langgraph.pregel.remote.RemoteGraph.aget_state_history
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L549
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步遍历线程的历史状态快照。

## 签名 {#signature}

```python
async def aget_state_history(
    self,
    config: RunnableConfig,
    *,
    filter: dict[str, Any] | None = None,
    before: RunnableConfig | None = None,
    limit: int | None = None,
    headers: dict[str, str] | None = None,
    params: QueryParamTypes | None = None,
) -> AsyncIterator[StateSnapshot]: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：运行配置；合并后需在 `configurable` 中包含 `thread_id`。也可在其中指定检查点。
- <span id="filter"></span>`filter`：用于筛选历史记录的元数据。
- <span id="before"></span>`before`：包含检查点信息的配置；只查询该检查点之前的状态。
- <span id="limit"></span>`limit`：最多返回的状态数；未指定或传入零时使用 10。
- <span id="headers"></span>`headers`：要随本次请求发送的可选 HTTP 请求头。
- <span id="params"></span>`params`：要随本次请求发送的可选 URL 查询参数。

## 返回值 {#returns}

异步迭代器，按服务端的返回顺序逐项产出状态快照。

## 说明 {#notes}

调用 `POST /threads/{thread_id}/history`。要调用此异步方法，需配置 `client`。
