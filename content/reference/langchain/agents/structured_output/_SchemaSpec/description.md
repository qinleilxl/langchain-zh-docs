---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/_SchemaSpec/description"
title: "description"
kind: "attribute"
descriptionZh: "自定义的模式说明。"
qualifiedName: "langchain.agents.structured_output._SchemaSpec.description"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L169"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

自定义的模式说明。

## 签名 {#signature}

```python
description: str
```

未提供时，JSON Schema 字典使用 `description` 字段，其他模式使用类型的文档字符串。取不到说明时使用空字符串。
