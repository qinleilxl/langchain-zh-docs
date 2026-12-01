---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/agents/AgentStep/observation"
title: "observation"
qualifiedName: "langchain_core.agents.AgentStep.observation"
descriptionZh: "执行该智能体动作后得到的观察结果。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/agents.py#L139"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

执行该智能体动作后得到的观察结果。

原始结果类型不限；转换为消息时会尝试将非字符串结果序列化为 JSON，失败则调用 `str()`。

## 签名 {#signature}

~~~python
observation: Any
~~~
