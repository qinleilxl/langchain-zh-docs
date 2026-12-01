---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/aget_state
title: aget_state
kind: method
descriptionZh: 异步获取线程状态。
qualifiedName: langgraph.pregel.remote.RemoteGraph.aget_state
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L474
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步获取线程状态。

## 签名 {#signature}

```python
async def aget_state(
    self,
    config: RunnableConfig,
    *,
    subgraphs: bool = False,
    headers: dict[str, str] | None = None,
    params: QueryParamTypes | None = None,
) -> StateSnapshot: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：运行配置；合并后需在 `configurable` 中包含 `thread_id`。也可在其中指定检查点。
- <span id="subgraphs"></span>`subgraphs`：是否在返回的状态中包含子图状态。
- <span id="headers"></span>`headers`：要随本次请求发送的可选 HTTP 请求头。
- <span id="params"></span>`params`：要随本次请求发送的可选 URL 查询参数。

## 返回值 {#returns}

指定检查点的状态快照；未指定检查点时返回线程的最新状态。

## 说明 {#notes}

指定了检查点时调用 `POST /threads/{thread_id}/state/checkpoint`，否则调用 `GET /threads/{thread_id}/state`。要调用此异步方法，需配置 `client`。
