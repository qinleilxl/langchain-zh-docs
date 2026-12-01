---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/_HumanInTheLoopState/hitl_edited_tool_calls"
title: "hitl_edited_tool_calls"
qualifiedName: "langchain.agents.middleware.human_in_the_loop._HumanInTheLoopState.hitl_edited_tool_calls"
descriptionZh: "记录在 `after_model` 中对工具调用所做的修改，供 `wrap_tool_call` 使用。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L394"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

记录在 `after_model` 中对工具调用所做的修改，供 `wrap_tool_call` 使用。

## 签名 {#signature}

```python
hitl_edited_tool_calls: NotRequired[Annotated[dict[str, Action], PrivateStateAttr]]
```
