---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/messages"
title: "messages"
qualifiedName: "langchain.agents.middleware.types.ModelRequest.messages"
descriptionZh: "提供给聊天模型的消息列表。系统消息通过 `system_message` 单独保存，不包含在此列表中。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L151"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

提供给聊天模型的消息列表。系统消息通过 `system_message` 单独保存，不包含在此列表中。

## 签名 {#signature}

```python
messages: list[AnyMessage]
```
