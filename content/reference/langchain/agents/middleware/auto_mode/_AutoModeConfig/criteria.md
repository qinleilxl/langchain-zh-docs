---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/_AutoModeConfig/criteria"
title: "criteria"
qualifiedName: "langchain.agents.middleware.auto_mode._AutoModeConfig.criteria"
descriptionZh: "决策问题使用的可选判定标准，描述应当阻止和允许的两种结果。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/auto_mode.py#L54"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

决策问题使用的可选判定标准，描述应当阻止和允许的两种结果。

## 签名 {#signature}

```python
criteria: NoulCriteria | None = Field(default=NoulCriteria(true=_DEFAULT_TRUE_CRITERIA, false=_DEFAULT_FALSE_CRITERIA))
```

**说明：** 这里展示的是内部 Pydantic 字段本身的默认值。公开构造函数会显式传入 `criteria`；调用者省略参数时，实际传入 `None`，并不触发这个字段默认值。
