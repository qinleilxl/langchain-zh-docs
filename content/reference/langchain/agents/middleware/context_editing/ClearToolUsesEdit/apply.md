---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ClearToolUsesEdit/apply"
title: "apply"
qualifiedName: "langchain.agents.middleware.context_editing.ClearToolUsesEdit.apply"
descriptionZh: "应用工具结果清理策略。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py#L79"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

应用工具结果清理策略。

## 签名 {#signature}

```python
def apply(
    self,
    messages: list[AnyMessage],
    *,
    count_tokens: TokenCounter,
) -> None:
    ...
```

**说明：** `messages` 是就地修改的消息列表。`count_tokens` 接收消息序列并返回 token 数，用于判断是否触发清理以及已经腾出的 token 数。
