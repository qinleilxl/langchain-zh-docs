---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/_security/_ssrf_protection/is_safe_url"
title: "is_safe_url"
qualifiedName: "langchain_core._security._ssrf_protection.is_safe_url"
descriptionZh: "以布尔值表示 URL 是否通过 SSRF 防护校验。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_ssrf_protection.py#L110"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

以布尔值表示 URL 是否通过 SSRF 防护校验。

## 签名 {#signature}

~~~python
is_safe_url(
    url: str | AnyHttpUrl,
    *,
    allow_private: bool = False,
    allow_http: bool = True,
) -> bool
~~~

这是 [`validate_safe_url`](https://reference.langchain.com/python/langchain-core/_security/_ssrf_protection/validate_safe_url) 的布尔值形式，采用相同的校验规则。

## 参数 {#parameters}

- `url`（`str | AnyHttpUrl`）：要校验的 URL，可使用字符串或 Pydantic URL 对象。
- `allow_private`（`bool`）：是否采用面向可信开发环境的私有网络与本机访问设置。默认 `False`；这项设置不会关闭云环境元数据防护。
- `allow_http`（`bool`）：是否允许 HTTP。默认为 `True`，即 HTTP 和 HTTPS 均可；设为 `False` 时只接受 HTTPS。

## 返回值 {#returns}

`bool`：通过时为 `True`；若校验抛出 `ValueError`，返回 `False`。
