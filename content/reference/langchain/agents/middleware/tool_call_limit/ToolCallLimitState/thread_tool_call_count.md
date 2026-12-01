---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitState/thread_tool_call_count"
title: "thread_tool_call_count"
qualifiedName: "langchain.agents.middleware.tool_call_limit.ToolCallLimitState.thread_tool_call_count"
descriptionZh: "工具名到会话线程累计调用次数的映射，`'__all__'` 键记录全部工具的调用次数。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_call_limit.py#L49"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

工具名到会话线程累计调用次数的映射，`'__all__'` 键记录全部工具的调用次数。

## 签名 {#signature}

```python
thread_tool_call_count: NotRequired[Annotated[dict[str, int], PrivateStateAttr]]
```
