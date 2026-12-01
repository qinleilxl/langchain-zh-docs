---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/_security/_transport/SSRFSafeTransport/handle_async_request"
title: "handle_async_request"
qualifiedName: "langchain_core._security._transport.SSRFSafeTransport.handle_async_request"
descriptionZh: "校验出站请求的目标并以异步方式处理请求。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_transport.py#L58"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

校验出站请求的目标并以异步方式处理请求。

## 签名 {#signature}

~~~python
async def handle_async_request(self, request: httpx.Request) -> httpx.Response
~~~

由 HTTPX 异步客户端调用。请求目标先经过 [`SSRFPolicy`](https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy) 校验；目标被阻止时抛出 [`SSRFBlockedError`](https://reference.langchain.com/python/langchain-core/_security/_exceptions/SSRFBlockedError)。

## 参数 {#parameters}

- `request`（`httpx.Request`）：待处理的 HTTPX 请求对象。

## 返回值 {#returns}

`httpx.Response`：由底层传输层返回的响应。
