---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/_security/_transport/SSRFSafeSyncTransport"
title: "SSRFSafeSyncTransport"
qualifiedName: "langchain_core._security._transport.SSRFSafeSyncTransport"
descriptionZh: "按 SSRF 防护策略检查 DNS 解析结果的 HTTPX 同步传输层。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_transport.py#L130"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

按 SSRF 防护策略检查 DNS 解析结果的 HTTPX 同步传输层。

## 签名 {#signature}

~~~python
SSRFSafeSyncTransport(
    policy: SSRFPolicy = DEFAULT_SSRF_POLICY,
    **transport_kwargs: object,
)
~~~

继承自 `httpx.BaseTransport`。这是 [`SSRFSafeTransport`](https://reference.langchain.com/python/langchain-core/_security/_transport/SSRFSafeTransport) 的同步版本，采用相同的防护流程。

## 构造参数 {#constructors}

- `policy`（`SSRFPolicy`）：传输层使用的策略，默认为 [`DEFAULT_SSRF_POLICY`](https://reference.langchain.com/python/langchain-core/_security/_policy/DEFAULT_SSRF_POLICY)。
- `**transport_kwargs`：传给底层 HTTPX 同步传输层的额外关键字参数。

## 方法 {#methods}

- [`handle_request`](https://reference.langchain.com/python/langchain-core/_security/_transport/SSRFSafeSyncTransport/handle_request)：校验目标并处理请求。
- [`close`](https://reference.langchain.com/python/langchain-core/_security/_transport/SSRFSafeSyncTransport/close)：同步关闭底层传输层。
