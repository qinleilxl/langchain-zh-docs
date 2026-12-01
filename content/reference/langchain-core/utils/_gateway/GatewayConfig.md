---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/utils/_gateway/GatewayConfig"
title: "GatewayConfig"
qualifiedName: "langchain_core.utils._gateway.GatewayConfig"
descriptionZh: "保存已解析的 LangSmith 网关配置。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/_gateway.py#L44"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存已解析的 LangSmith 网关配置。

这是内部 API。该命名元组存放已经解析完毕的配置值，本身不读取环境变量，也不会连接网关。

## 签名 {#signature}

~~~python
GatewayConfig(
    base_url: str | None,
    api_key: Any,
    base_url_from_gateway: bool,
)
~~~

## 继承关系 {#extends}

`typing.NamedTuple`

## 构造方式 {#constructors}

按此顺序传入三个字段，也可用关键字传参。

- `base_url`（`str | None`）：客户端应使用的基础 URL；为 `None` 时由提供商 SDK 选择默认值。
- `api_key`（`Any`）：保存最终选用的 API 密钥；没有找到密钥时为 `None`。
- `base_url_from_gateway`（`bool`）：标记基础 URL 是否由 LangSmith 网关配置提供。

## 属性 {#properties}

- <span id="member-base_url-0"></span>[`base_url`](https://reference.langchain.com/python/langchain-core/utils/_gateway/GatewayConfig/base_url)：客户端应使用的基础 URL；为 `None` 时由提供商 SDK 选择默认值。
- <span id="member-api_key-1"></span>[`api_key`](https://reference.langchain.com/python/langchain-core/utils/_gateway/GatewayConfig/api_key)：保存最终选用的 API 密钥；没有找到密钥时为 `None`。
- <span id="member-base_url_from_gateway-2"></span>[`base_url_from_gateway`](https://reference.langchain.com/python/langchain-core/utils/_gateway/GatewayConfig/base_url_from_gateway)：标记基础 URL 是否由 LangSmith 网关配置提供。
