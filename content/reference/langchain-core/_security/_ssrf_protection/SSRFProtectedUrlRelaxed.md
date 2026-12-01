---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/_security/_ssrf_protection/SSRFProtectedUrlRelaxed"
title: "SSRFProtectedUrlRelaxed"
qualifiedName: "langchain_core._security._ssrf_protection.SSRFProtectedUrlRelaxed"
descriptionZh: "使用宽松校验模式的 Pydantic URL 类型别名。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_ssrf_protection.py#L147"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

使用宽松校验模式的 Pydantic URL 类型别名。

## 签名 {#signature}

~~~python
SSRFProtectedUrlRelaxed = Annotated[HttpUrl, BeforeValidator(_validate_url_ssrf_relaxed)]
~~~

在解析为 `HttpUrl` 前校验 URL。与严格类型相比，它允许受信任开发环境所需的私有网络目标；不要用于不受信任的 URL。云环境元数据服务仍受保护。
