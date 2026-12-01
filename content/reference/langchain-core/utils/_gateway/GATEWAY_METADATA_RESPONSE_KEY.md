---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/utils/_gateway/GATEWAY_METADATA_RESPONSE_KEY"
title: "GATEWAY_METADATA_RESPONSE_KEY"
qualifiedName: "langchain_core.utils._gateway.GATEWAY_METADATA_RESPONSE_KEY"
descriptionZh: "生成结果中保存 LangSmith 网关元数据的键。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/_gateway.py#L29"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

生成结果中保存 LangSmith 网关元数据的键。

集成将解析后的网关元数据放入生成结果的 `generation_info`；LangSmith 追踪器据此填写运行元数据。

## 签名 {#signature}

~~~python
GATEWAY_METADATA_RESPONSE_KEY = "lc_gateway_metadata"
~~~
