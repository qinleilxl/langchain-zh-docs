---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/utils/_gateway/GatewayConfig/api_key"
title: "api_key"
qualifiedName: "langchain_core.utils._gateway.GatewayConfig.api_key"
descriptionZh: "保存最终选用的 API 密钥；没有找到密钥时为 None。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/_gateway.py#L59"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存最终选用的 API 密钥；没有找到密钥时为 `None`。

显式传入的值原样保留；从环境读取的值由 Pydantic 包装为 `SecretStr`。

## 签名 {#signature}

~~~python
api_key: Any
~~~
