---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/_SchemaSpec/name"
title: "name"
kind: "attribute"
descriptionZh: "工具调用使用的模式名称。"
qualifiedName: "langchain.agents.structured_output._SchemaSpec.name"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L117"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

工具调用使用的模式名称。

## 签名 {#signature}

```python
name: str
```

未显式指定时，Pydantic 模型、`dataclass` 和 `TypedDict` 使用类名，JSON Schema 字典使用 `title` 字段。如果没有这些信息，则生成名称。
