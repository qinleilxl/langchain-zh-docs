---
kind: "property"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/system_prompt"
title: "system_prompt"
qualifiedName: "langchain.agents.middleware.types.ModelRequest.system_prompt"
descriptionZh: "从 `system_message` 获取系统提示词文本。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L161"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

从 `system_message` 获取系统提示词文本。

## 签名 {#signature}

```python
system_prompt: str | None
```

## 返回值 {#returns}

`str | None`

存在系统消息时返回其文本，否则返回 `None`。

**说明：** 这是兼容旧代码的属性。新代码应通过 `system_message` 保留完整的系统消息。
