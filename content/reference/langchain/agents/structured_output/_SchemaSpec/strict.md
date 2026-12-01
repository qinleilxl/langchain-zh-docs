---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/_SchemaSpec/strict"
title: "strict"
kind: "attribute"
descriptionZh: "标记是否要求严格校验模式。"
qualifiedName: "langchain.agents.structured_output._SchemaSpec.strict"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L175"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

标记是否要求严格校验模式。

## 签名 {#signature}

```python
strict: bool | None = None
```

默认值为 `None`。原生结构化输出策略在该值为 `True` 时，会向支持此功能的模型提供商传入严格校验设置。
