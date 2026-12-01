---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/tools"
title: "tools"
qualifiedName: "langchain.agents.middleware.types.ModelRequest.tools"
descriptionZh: "本次模型请求可用的工具，支持 `BaseTool` 实例和字典表示。构造时未提供该值，则使用新的空列表。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L154"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

本次模型请求可用的工具，支持 `BaseTool` 实例和字典表示。构造时未提供该值，则使用新的空列表。

## 签名 {#signature}

```python
tools: list[BaseTool | dict[str, Any]]
```
