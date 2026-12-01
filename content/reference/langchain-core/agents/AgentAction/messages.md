---
kind: "property"
source: "https://reference.langchain.com/python/langchain-core/agents/AgentAction/messages"
title: "messages"
qualifiedName: "langchain_core.agents.AgentAction.messages"
descriptionZh: "返回与该动作对应的消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/agents.py#L102"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

返回与该动作对应的消息。

普通动作把 `log` 包装成一个 `AIMessage`；如果实际对象是 `AgentActionMessageLog`，则直接返回原有的 `message_log`。

## 签名 {#signature}

~~~python
messages: Sequence[BaseMessage]
~~~
