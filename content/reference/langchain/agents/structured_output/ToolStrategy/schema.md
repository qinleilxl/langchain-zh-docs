---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy/schema"
title: "schema"
kind: "attribute"
descriptionZh: "用于定义结构化输出工具调用参数的模式。"
qualifiedName: "langchain.agents.structured_output.ToolStrategy.schema"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L251"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于定义结构化输出工具调用参数的模式。

## 签名 {#signature}

```python
schema: type[SchemaT] | UnionType | dict[str, Any]
```

支持 Pydantic 模型、`dataclass`、`TypedDict` 和 JSON Schema 字典。可以用联合类型或 JSON Schema 的 `oneOf` 指定多个候选模式。
