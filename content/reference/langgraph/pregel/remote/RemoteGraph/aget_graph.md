---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/aget_graph
title: aget_graph
kind: method
descriptionZh: 异步获取远程助手的图结构。
qualifiedName: langgraph.pregel.remote.RemoteGraph.aget_graph
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L291
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步获取远程助手的图结构。

## 签名 {#signature}

```python
async def aget_graph(
    self,
    config: RunnableConfig | None = None,
    *,
    xray: int | bool = False,
    headers: dict[str, str] | None = None,
    params: QueryParamTypes | None = None,
) -> DrawableGraph: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：为了与 Runnable 接口兼容而保留；此方法不使用该参数。
- <span id="xray"></span>`xray`：设为 `True` 时包含子图。传入整数时，只包含深度不超过该值的子图。
- `headers`：要随本次请求发送的可选 HTTP 请求头。
- `params`：要随本次请求发送的可选 URL 查询参数。

## 返回值 {#returns}

由远程节点和边组成的可视化 `DrawableGraph`。

## 说明 {#notes}

调用 `GET /assistants/{assistant_id}/graph`，并把收到的 JSON 转换为图对象。要调用此异步方法，需配置 `client`。
