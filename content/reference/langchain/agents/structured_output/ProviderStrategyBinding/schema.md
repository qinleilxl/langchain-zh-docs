---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategyBinding/schema"
title: "schema"
kind: "attribute"
descriptionZh: "最初为结构化输出提供的模式，可以是 Pydantic 模型、`dataclass`、`TypedDict` 或 JSON Schema 字典。"
qualifiedName: "langchain.agents.structured_output.ProviderStrategyBinding.schema"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L383"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

最初为结构化输出提供的模式，可以是 Pydantic 模型、`dataclass`、`TypedDict` 或 JSON Schema 字典。

## 签名 {#signature}

```python
schema: type[SchemaT] | dict[str, Any]
```
