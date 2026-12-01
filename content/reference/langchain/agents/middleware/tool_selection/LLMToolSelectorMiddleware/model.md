---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/LLMToolSelectorMiddleware/model"
title: "model"
qualifiedName: "langchain.agents.middleware.tool_selection.LLMToolSelectorMiddleware.model"
descriptionZh: "单独用于筛选工具的聊天模型。为 `None` 时使用当前智能体请求中的模型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_selection.py#L212"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

单独用于筛选工具的聊天模型。为 `None` 时使用当前智能体请求中的模型。

## 签名 {#signature}

```python
self.model: BaseChatModel | None = model
```
