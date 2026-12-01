---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/additional_blocked_cidrs"
title: "additional_blocked_cidrs"
qualifiedName: "langchain_core._security._policy.SSRFPolicy.additional_blocked_cidrs"
descriptionZh: "要额外拦截的 IPv4 或 IPv6 网段。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_policy.py#L113"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

要额外拦截的 IPv4 或 IPv6 网段。

## 签名 {#signature}

~~~python
additional_blocked_cidrs: tuple[ipaddress.IPv4Network | ipaddress.IPv6Network, ...] = ()
~~~

接受由 IPv4 或 IPv6 网络对象组成的元组。默认为空，不在默认限制之外添加网段。
