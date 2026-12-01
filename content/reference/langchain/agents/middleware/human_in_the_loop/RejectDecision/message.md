---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/RejectDecision/message"
title: "message"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.RejectDecision.message"
descriptionZh: "审查者给出的拒绝理由。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L143"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

审查者给出的拒绝理由。

转发给模型时，这段理由会被表述为用户的拒绝。如果省略理由，系统会告诉模型：该工具未执行，除非用户要求，否则不要重试相同的工具调用。

## 签名 {#signature}

```python
message: NotRequired[str]
```
