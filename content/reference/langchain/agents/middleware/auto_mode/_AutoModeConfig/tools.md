---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/_AutoModeConfig/tools"
title: "tools"
qualifiedName: "langchain.agents.middleware.auto_mode._AutoModeConfig.tools"
descriptionZh: "执行前需要进行风险分类的工具实例或名称列表，至少包含一项。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/auto_mode.py#L52"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

执行前需要进行风险分类的工具实例或名称列表，至少包含一项。

## 签名 {#signature}

```python
tools: list[str | BaseTool] = Field(min_length=1)
```
