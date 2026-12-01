---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy/tool_message_content"
title: "tool_message_content"
kind: "attribute"
descriptionZh: "模型调用结构化输出专用工具后返回的工具消息内容。"
qualifiedName: "langchain.agents.structured_output.ToolStrategy.tool_message_content"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L252"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

模型调用结构化输出专用工具后返回的工具消息内容。

## 签名 {#signature}

```python
tool_message_content: str | None
```

默认值为 `None`。未指定内容时，智能体会生成一条包含结构化响应的工具消息。
