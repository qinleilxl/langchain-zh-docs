---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/_security/_policy/validate_url_sync"
title: "validate_url_sync"
qualifiedName: "langchain_core._security._policy.validate_url_sync"
descriptionZh: "同步校验 URL 的协议方案与主机名，不执行 DNS 解析。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_policy.py#L283"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

同步校验 URL 的协议方案与主机名，不执行 DNS 解析。

## 签名 {#signature}

~~~python
validate_url_sync(
    url: str,
    policy: SSRFPolicy = DEFAULT_SSRF_POLICY,
) -> None
~~~

可用于 Pydantic 验证器等同步场景。此检查不等同于校验解析得到的 IP 地址。需要包含 DNS 解析的检查时，可在异步流程中使用 [`validate_url`](https://reference.langchain.com/python/langchain-core/_security/_policy/validate_url)。

## 参数 {#parameters}

- `url`（`str`）：要校验的 URL。
- `policy`（`SSRFPolicy`）：用于校验的策略，默认为 [`DEFAULT_SSRF_POLICY`](https://reference.langchain.com/python/langchain-core/_security/_policy/DEFAULT_SSRF_POLICY)。

## 异常 {#raises}

若 URL 不符合策略，抛出 [`SSRFBlockedError`](https://reference.langchain.com/python/langchain-core/_security/_exceptions/SSRFBlockedError)；通过时不返回值。
