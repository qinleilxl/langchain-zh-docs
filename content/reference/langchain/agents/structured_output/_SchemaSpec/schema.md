---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/_SchemaSpec/schema"
title: "schema"
kind: "attribute"
descriptionZh: "描述响应结构的原始模式。"
qualifiedName: "langchain.agents.structured_output._SchemaSpec.schema"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L160"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

描述响应结构的原始模式。

## 签名 {#signature}

```python
schema: type[SchemaT] | dict[str, Any]
```

模式可以是 Pydantic 模型、`dataclass`、`TypedDict` 或 JSON Schema 字典。
