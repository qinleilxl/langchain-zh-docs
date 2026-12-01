---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitState/thread_model_call_count"
title: "thread_model_call_count"
qualifiedName: "langchain.agents.middleware.model_call_limit.ModelCallLimitState.thread_model_call_count"
descriptionZh: "记录同一会话线程跨多次智能体运行的模型调用累计次数。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_call_limit.py#L33"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

记录同一会话线程跨多次智能体运行的模型调用累计次数。

## 签名 {#signature}

```python
thread_model_call_count: NotRequired[Annotated[int, PrivateStateAttr]]
```
