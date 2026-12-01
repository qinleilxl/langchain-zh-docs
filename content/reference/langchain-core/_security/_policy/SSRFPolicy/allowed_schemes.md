---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/allowed_schemes"
title: "allowed_schemes"
qualifiedName: "langchain_core._security._policy.SSRFPolicy.allowed_schemes"
descriptionZh: "允许的 URL 协议方案集合。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_policy.py#L107"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

允许的 URL 协议方案集合。

## 签名 {#signature}

~~~python
allowed_schemes: frozenset[str] = frozenset({'http', 'https'})
~~~

默认为 HTTP 和 HTTPS。此字段只定义允许的协议方案，网络请求仍需经过目标地址校验。
