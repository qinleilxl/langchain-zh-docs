---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/_security/_exceptions/SSRFBlockedError"
title: "SSRFBlockedError"
qualifiedName: "langchain_core._security._exceptions.SSRFBlockedError"
descriptionZh: "请求被服务端请求伪造（SSRF）防护策略阻止时抛出的异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_exceptions.py#L4"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

请求被服务端请求伪造（SSRF）防护策略阻止时抛出的异常。

## 签名 {#signature}

~~~python
SSRFBlockedError(reason: str)
~~~

继承自 `Exception`。异常保存拦截原因，可通过 [`reason`](https://reference.langchain.com/python/langchain-core/_security/_exceptions/SSRFBlockedError/reason) 查看。

## 构造参数 {#constructors}

- `reason`（`str`）：请求被拦截的原因，也是异常的消息文本。
