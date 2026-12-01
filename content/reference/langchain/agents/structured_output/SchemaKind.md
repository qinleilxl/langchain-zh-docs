---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/SchemaKind"
title: "SchemaKind"
kind: "alias"
descriptionZh: "表示结构化输出模式类别的字面量类型。"
qualifiedName: "langchain.agents.structured_output.SchemaKind"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L34"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

表示结构化输出模式类别的字面量类型。

## 签名 {#signature}

```python
SchemaKind = Literal['pydantic', 'dataclass', 'typeddict', 'json_schema']
```

四种值依次表示 Pydantic 模型、`dataclass`、`TypedDict` 和 JSON Schema 字典。
