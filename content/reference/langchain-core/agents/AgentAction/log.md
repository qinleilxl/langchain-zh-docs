---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/agents/AgentAction/log"
title: "log"
qualifiedName: "langchain_core.agents.AgentAction.log"
descriptionZh: "记录该动作的额外信息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/agents.py#L57"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

记录该动作的额外信息。

可以审计模型为何产生给定的工具名称和输入，也可把仅凭 `(tool, tool_input)` 无法恢复的信息传给后续轮次。对聊天模型的消息列表，可使用 `AgentActionMessageLog.message_log`。

## 签名 {#signature}

~~~python
log: str
~~~
