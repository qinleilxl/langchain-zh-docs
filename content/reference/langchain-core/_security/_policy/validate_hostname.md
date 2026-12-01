---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/_security/_policy/validate_hostname"
title: "validate_hostname"
qualifiedName: "langchain_core._security._policy.validate_hostname"
descriptionZh: "依据 SSRF 防护策略校验主机名。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_policy.py#L220"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

依据 SSRF 防护策略校验主机名。

## 签名 {#signature}

~~~python
validate_hostname(
    hostname: str,
    policy: SSRFPolicy,
) -> None
~~~

检查主机名本身是否符合配置的策略。此函数不解析 DNS。

## 参数 {#parameters}

- `hostname`（`str`）：要校验的主机名。
- `policy`（`SSRFPolicy`）：用于判断是否允许该目标的策略。

## 异常 {#raises}

若目标被策略阻止，抛出 [`SSRFBlockedError`](https://reference.langchain.com/python/langchain-core/_security/_exceptions/SSRFBlockedError)；通过时不返回值。
