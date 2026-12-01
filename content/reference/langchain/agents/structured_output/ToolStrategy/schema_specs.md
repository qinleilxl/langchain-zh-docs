---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy/schema_specs"
title: "schema_specs"
kind: "attribute"
descriptionZh: "为各候选工具调用模式生成的规格列表。"
qualifiedName: "langchain.agents.structured_output.ToolStrategy.schema_specs"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L269"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

为各候选工具调用模式生成的规格列表。

## 签名 {#signature}

```python
schema_specs: list[_SchemaSpec[Any]]
```

创建策略时会递归展开联合类型或 JSON Schema 的 `oneOf`，并为每个最终候选模式生成一份规格。
