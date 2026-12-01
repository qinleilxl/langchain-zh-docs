---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/_security/_ssrf_protection/SSRFProtectedUrl"
title: "SSRFProtectedUrl"
qualifiedName: "langchain_core._security._ssrf_protection.SSRFProtectedUrl"
descriptionZh: "带有 SSRF 防护验证器的 Pydantic URL 类型别名。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_ssrf_protection.py#L146"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

带有 SSRF 防护验证器的 Pydantic URL 类型别名。

## 签名 {#signature}

~~~python
SSRFProtectedUrl = Annotated[HttpUrl, BeforeValidator(_validate_url_ssrf_strict)]
~~~

在解析为 `HttpUrl` 前校验 URL。支持 HTTP 和 HTTPS，并默认限制对私有网络及本机的访问。
