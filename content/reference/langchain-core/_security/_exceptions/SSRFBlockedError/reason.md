---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/_security/_exceptions/SSRFBlockedError/reason"
title: "reason"
qualifiedName: "langchain_core._security._exceptions.SSRFBlockedError.reason"
descriptionZh: "记录此次请求被拦截的原因。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_exceptions.py#L8"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

记录此次请求被拦截的原因。

## 签名 {#signature}

~~~python
reason: str
~~~

构造 [`SSRFBlockedError`](https://reference.langchain.com/python/langchain-core/_security/_exceptions/SSRFBlockedError) 时传入的字符串保存在此属性中，也会成为异常消息。
