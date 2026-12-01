---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/_security/_policy/validate_resolved_ip"
title: "validate_resolved_ip"
qualifiedName: "langchain_core._security._policy.validate_resolved_ip"
descriptionZh: "依据 SSRF 防护策略校验解析得到的 IP 地址。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_policy.py#L198"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

依据 SSRF 防护策略校验解析得到的 IP 地址。

## 签名 {#signature}

~~~python
validate_resolved_ip(
    ip_str: str,
    policy: SSRFPolicy,
) -> None
~~~

校验传入的 IP 地址是否符合策略。传入的是已解析出的地址字符串，此函数不执行 DNS 查询。

## 参数 {#parameters}

- `ip_str`（`str`）：要校验的 IP 地址字符串。
- `policy`（`SSRFPolicy`）：用于判断是否允许该目标的策略。

## 异常 {#raises}

若目标被策略阻止，抛出 [`SSRFBlockedError`](https://reference.langchain.com/python/langchain-core/_security/_exceptions/SSRFBlockedError)；通过时不返回值。
