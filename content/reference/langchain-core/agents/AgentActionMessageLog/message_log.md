---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/agents/AgentActionMessageLog/message_log"
title: "message_log"
qualifiedName: "langchain_core.agents.AgentActionMessageLog.message_log"
descriptionZh: "保留模型在解析工具调用前生成的聊天消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/agents.py#L117"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保留模型在解析工具调用前生成的聊天消息。

当工具名称和输入不足以还原模型输出时，后续轮次可用这些原始消息重建对话历史。`log` 是字符串，`message_log` 则是聊天消息序列。

## 签名 {#signature}

~~~python
message_log: Sequence[BaseMessage]
~~~
