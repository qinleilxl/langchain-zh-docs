---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategy/schema_spec"
title: "schema_spec"
kind: "attribute"
descriptionZh: "提供商原生结构化输出使用的模式规格。"
qualifiedName: "langchain.agents.structured_output.ProviderStrategy.schema_spec"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L295"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

提供商原生结构化输出使用的模式规格。

## 签名 {#signature}

```python
schema_spec: _SchemaSpec[SchemaT]
```

包含模式名称和 JSON Schema 等信息，也记录是否要求提供商执行严格校验。
