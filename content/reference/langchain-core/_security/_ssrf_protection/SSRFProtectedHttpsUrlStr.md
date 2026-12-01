---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/_security/_ssrf_protection/SSRFProtectedHttpsUrlStr"
title: "SSRFProtectedHttpsUrlStr"
qualifiedName: "langchain_core._security._ssrf_protection.SSRFProtectedHttpsUrlStr"
descriptionZh: "只接受 HTTPS 的字符串类型别名。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_ssrf_protection.py#L153"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

只接受 HTTPS 的字符串类型别名。

## 签名 {#signature}

~~~python
SSRFProtectedHttpsUrlStr = Annotated[str, BeforeValidator(_validate_url_ssrf_https_only)]
~~~

在 Pydantic 解析时先校验 URL；验证后的字段仍为 `str`，不会转换为 `HttpUrl` 对象。
