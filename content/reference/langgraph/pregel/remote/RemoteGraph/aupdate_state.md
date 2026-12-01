---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/aupdate_state
title: aupdate_state
kind: method
descriptionZh: 异步更新线程状态。
qualifiedName: langgraph.pregel.remote.RemoteGraph.aupdate_state
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L639
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步更新线程状态。

## 签名 {#signature}

```python
async def aupdate_state(
    self,
    config: RunnableConfig,
    values: dict[str, Any] | Any | None,
    as_node: str | None = None,
    *,
    headers: dict[str, str] | None = None,
    params: QueryParamTypes | None = None,
) -> RunnableConfig: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：运行配置；合并后需在 `configurable` 中包含 `thread_id`。也可在其中指定检查点。
- <span id="values"></span>`values`：要写入线程状态的值。
- <span id="as_node"></span>`as_node`：把此次更新视为由此节点执行时产生的输出。
- `headers`：要随本次请求发送的可选 HTTP 请求头。
- `params`：要随本次请求发送的可选 URL 查询参数。

## 返回值 {#returns}

更新后的线程配置，包含服务端返回的检查点信息。

## 说明 {#notes}

调用 `POST /threads/{thread_id}/state`。要调用此异步方法，需配置 `client`。
