---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/_security/_transport/ssrf_safe_async_client"
title: "ssrf_safe_async_client"
qualifiedName: "langchain_core._security._transport.ssrf_safe_async_client"
descriptionZh: "创建启用 SSRF 防护的 HTTPX 异步客户端。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_transport.py#L226"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

创建启用 SSRF 防护的 HTTPX 异步客户端。

## 签名 {#signature}

~~~python
ssrf_safe_async_client(
    policy: SSRFPolicy = DEFAULT_SSRF_POLICY,
    **kwargs: object,
) -> httpx.AsyncClient
~~~

客户端会使用 [`SSRFSafeTransport`](https://reference.langchain.com/python/langchain-core/_security/_transport/SSRFSafeTransport)。默认跟随重定向，最多跟随 10 次；每次重定向都重新校验目标。

## 参数 {#parameters}

- `policy`（`SSRFPolicy`）：用于检查请求目标的策略，默认为 [`DEFAULT_SSRF_POLICY`](https://reference.langchain.com/python/langchain-core/_security/_policy/DEFAULT_SSRF_POLICY)。
- `**kwargs`：`verify`、`cert`、`retries` 等传输层选项传给底层 HTTPX 传输层；其他客户端选项由 `httpx.AsyncClient` 接收。

## 返回值 {#returns}

`httpx.AsyncClient`：已配置防护传输层的客户端。函数本身不发送请求。
