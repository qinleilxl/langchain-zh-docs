---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEdit/apply"
title: "apply"
qualifiedName: "langchain.agents.middleware.context_editing.ContextEdit.apply"
descriptionZh: "就地编辑消息列表。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py#L47"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

就地编辑消息列表。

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

**说明：** 此方法就地更新 `messages`，不返回新的列表。`count_tokens` 用于按当前上下文计算 token 数。
