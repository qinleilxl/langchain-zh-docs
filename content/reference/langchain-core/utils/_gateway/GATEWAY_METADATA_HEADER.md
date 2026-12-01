---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/utils/_gateway/GATEWAY_METADATA_HEADER"
title: "GATEWAY_METADATA_HEADER"
qualifiedName: "langchain_core.utils._gateway.GATEWAY_METADATA_HEADER"
descriptionZh: "LangSmith 网关返回逐请求元数据时使用的 HTTP 响应标头名称。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/_gateway.py#L33"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

LangSmith 网关返回逐请求元数据时使用的 HTTP 响应标头名称。

标头值使用 JSON 编码，可包含本次请求解析出的提供商和模型。

## 签名 {#signature}

~~~python
GATEWAY_METADATA_HEADER = "X-LangSmith-Gateway-Metadata"
~~~
