---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/_security/_transport/SSRFSafeTransport"
title: "SSRFSafeTransport"
qualifiedName: "langchain_core._security._transport.SSRFSafeTransport"
descriptionZh: "按 SSRF 防护策略检查 DNS 解析结果的 HTTPX 异步传输层。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_transport.py#L31"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

按 SSRF 防护策略检查 DNS 解析结果的 HTTPX 异步传输层。

## 签名 {#signature}

~~~python
SSRFSafeTransport(
    policy: SSRFPolicy = DEFAULT_SSRF_POLICY,
    **transport_kwargs: object,
)
~~~

继承自 `httpx.AsyncBaseTransport`。每次发送请求前，它会检查协议方案和主机名，解析 DNS 并校验返回的所有 IP 地址。随后连接到已验证的地址，同时保留原始 `Host` 标头和用于 TLS 握手的服务器名称（SNI）。启用客户端重定向时，每一跳的新目标都会重新经过防护检查。

## 构造参数 {#constructors}

- `policy`（`SSRFPolicy`）：传输层使用的策略，默认为 [`DEFAULT_SSRF_POLICY`](https://reference.langchain.com/python/langchain-core/_security/_policy/DEFAULT_SSRF_POLICY)。
- `**transport_kwargs`：传给底层 HTTPX 异步传输层的额外关键字参数。

## 方法 {#methods}

- [`handle_async_request`](https://reference.langchain.com/python/langchain-core/_security/_transport/SSRFSafeTransport/handle_async_request)：校验目标并处理请求。
- [`aclose`](https://reference.langchain.com/python/langchain-core/_security/_transport/SSRFSafeTransport/aclose)：异步关闭底层传输层。
