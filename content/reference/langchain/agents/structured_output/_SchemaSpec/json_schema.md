---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/_SchemaSpec/json_schema"
title: "json_schema"
kind: "attribute"
descriptionZh: "与结构化输出模式对应的 JSON Schema 字典。"
qualifiedName: "langchain.agents.structured_output._SchemaSpec.json_schema"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L135"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

与结构化输出模式对应的 JSON Schema 字典。

## 签名 {#signature}

```python
json_schema: dict[str, Any]
```

如果传入的就是 JSON Schema 字典，则使用原字典。其他模式由 Pydantic 生成 JSON Schema。
