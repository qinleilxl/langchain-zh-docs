---
source: "https://reference.langchain.com/python/langsmith/client/Client/request_with_retries"
title: "request_with_retries"
kind: "method"
descriptionZh: "发送 HTTP 请求，必要时重试。"
qualifiedName: "langsmith.client.Client.request_with_retries"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L1918"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

发送 HTTP 请求，必要时重试。

## 签名 {#signature}

```python
request_with_retries(
    self,
    /,
    method: Literal['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    pathname: str,
    *,
    request_kwargs: Optional[Mapping] = None,
    stop_after_attempt: int = 1,
    retry_on: Optional[Sequence[type[BaseException]]] = None,
    to_ignore: Optional[Sequence[type[BaseException]]] = None,
    handle_response: Optional[Callable[[requests.Response, int], Any]] = None,
    _context: str = '',
    **kwargs: Any,
) -> requests.Response
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="method"></span>`method` | `Literal['GET', 'POST', 'PUT', 'PATCH', 'DELETE']` | 是 | HTTP 请求方法。 |
| <span id="pathname"></span>`pathname` | `str` | 是 | 请求的路径，拼接到 API 基准 URL 之后。 |
| <span id="request_kwargs"></span>`request_kwargs` | `Optional[Mapping]` | 否 | 附加请求参数。 默认值：`None`。 |
| <span id="stop_after_attempt"></span>`stop_after_attempt` | `int` | 否 | 最多尝试的次数。 默认值：`1`。 |
| <span id="retry_on"></span>`retry_on` | `Optional[Sequence[type[BaseException]]]` | 否 | 在默认处理的 `LangSmithConnectionError` 和 `LangSmithAPIError` 之外，需要重试的其他异常。 |
| <span id="to_ignore"></span>`to_ignore` | `Optional[Sequence[type[BaseException]]]` | 否 | 要忽略或交给调用方处理的异常。 默认值：`None`。 |
| <span id="handle_response"></span>`handle_response` | `Optional[Callable[[requests.Response, int], Any]]` | 否 | 接收响应和尝试次数，并决定是否继续重试的函数。 默认值：`None`。 |
| <span id="_context"></span>`_context` | `str` | 否 | 请求的上下文。 默认值：`''`。 |
| <span id="**kwargs"></span><span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给请求的附加关键字参数。 |

## 返回值 {#returns}

`requests.Response`，即 HTTP 响应对象。
