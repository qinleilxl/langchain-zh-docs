---
kind: "property"
source: "https://reference.langchain.com/python/langchain-core/agents/AgentFinish/messages"
title: "messages"
qualifiedName: "langchain_core.agents.AgentFinish.messages"
descriptionZh: "将最终输出日志表示为聊天消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/agents.py#L188"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将最终输出日志表示为聊天消息。

返回一个列表，其中只有一条 `AIMessage`，正文是 `log`，不是 `return_values` 字典。

## 签名 {#signature}

~~~python
messages: Sequence[BaseMessage]
~~~
