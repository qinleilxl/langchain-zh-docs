---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/SchemaT"
title: "SchemaT"
kind: "attribute"
descriptionZh: "表示结构化输出模式所对应类型的类型变量。"
qualifiedName: "langchain.agents.structured_output.SchemaT"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L32"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

表示结构化输出模式所对应类型的类型变量。

## 签名 {#signature}

```python
SchemaT = TypeVar('SchemaT')
```

该类型变量由 `ToolStrategy`、`ProviderStrategy` 等泛型类使用，可表示 Pydantic 模型、`dataclass` 或 `TypedDict` 对应的输出类型。
