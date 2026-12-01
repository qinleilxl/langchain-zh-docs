---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/_security/_ssrf_protection/validate_safe_url"
title: "validate_safe_url"
qualifiedName: "langchain_core._security._ssrf_protection.validate_safe_url"
descriptionZh: "校验 URL，提供服务端请求伪造（SSRF）防护。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_ssrf_protection.py#L41"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

校验 URL，提供服务端请求伪造（SSRF）防护。

## 签名 {#signature}

~~~python
validate_safe_url(
    url: str | AnyHttpUrl,
    *,
    allow_private: bool = False,
    allow_http: bool = True,
) -> str
~~~

默认阻止访问私有网络和云环境元数据服务。此函数用于校验输入，不发送 HTTP 请求。

## 参数 {#parameters}

- `url`（`str | AnyHttpUrl`）：要校验的 URL，可使用字符串或 Pydantic URL 对象。
- `allow_private`（`bool`）：是否采用面向可信开发环境的私有网络与本机访问设置。默认 `False`；这项设置不会关闭云环境元数据防护。
- `allow_http`（`bool`）：是否允许 HTTP。默认为 `True`，即 HTTP 和 HTTPS 均可；设为 `False` 时只接受 HTTPS。

## 返回值 {#returns}

`str`：通过校验的 URL 字符串。

## 异常 {#raises}

URL 无效或受防护策略阻止时抛出 `ValueError`。
