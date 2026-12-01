---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/_security/_policy/DEFAULT_SSRF_POLICY"
title: "DEFAULT_SSRF_POLICY"
qualifiedName: "langchain_core._security._policy.DEFAULT_SSRF_POLICY"
descriptionZh: "使用默认配置创建的不可变 SSRF 防护策略。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_policy.py#L118"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

使用默认配置创建的不可变 SSRF 防护策略。

## 签名 {#signature}

~~~python
DEFAULT_SSRF_POLICY = SSRFPolicy()
~~~

由不带参数的 [`SSRFPolicy`](https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy) 创建。未明确提供其他策略的验证函数和传输层会使用它。
