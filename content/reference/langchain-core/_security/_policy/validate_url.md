---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/_security/_policy/validate_url"
title: "validate_url"
qualifiedName: "langchain_core._security._policy.validate_url"
descriptionZh: "异步执行包含 DNS 解析的 URL 安全校验。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_policy.py#L250"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

异步执行包含 DNS 解析的 URL 安全校验。

## 签名 {#signature}

~~~python
async def validate_url(
    url: str,
    policy: SSRFPolicy = DEFAULT_SSRF_POLICY,
) -> None
~~~

这是异步流程的主要校验入口。它先调用 [`validate_url_sync`](https://reference.langchain.com/python/langchain-core/_security/_policy/validate_url_sync) 检查 URL 的协议方案和主机名，再解析 DNS 并校验得到的每一个 IP 地址。

## 参数 {#parameters}

- `url`（`str`）：要校验的 URL。
- `policy`（`SSRFPolicy`）：用于校验的策略，默认为 [`DEFAULT_SSRF_POLICY`](https://reference.langchain.com/python/langchain-core/_security/_policy/DEFAULT_SSRF_POLICY)。

## 异常 {#raises}

校验不通过时抛出 [`SSRFBlockedError`](https://reference.langchain.com/python/langchain-core/_security/_exceptions/SSRFBlockedError)。通过时不返回值，也不会发送 HTTP 请求。
