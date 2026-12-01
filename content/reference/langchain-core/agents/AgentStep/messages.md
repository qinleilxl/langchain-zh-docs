---
kind: "property"
source: "https://reference.langchain.com/python/langchain-core/agents/AgentStep/messages"
title: "messages"
qualifiedName: "langchain_core.agents.AgentStep.messages"
descriptionZh: "把当前步骤的观察结果表示为消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/agents.py#L143"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

把当前步骤的观察结果表示为消息。

动作是 `AgentActionMessageLog` 时，返回一条以工具名命名的 `FunctionMessage`；其他情况下返回一条 `HumanMessage`。字符串直接作为内容，其他对象先尝试 JSON 序列化，失败时用 `str()`。

## 签名 {#signature}

~~~python
messages: Sequence[BaseMessage]
~~~
