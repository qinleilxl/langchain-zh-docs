---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/agents/AgentFinish/log"
title: "log"
qualifiedName: "langchain_core.agents.AgentFinish.log"
descriptionZh: "记录最终返回值对应的完整模型输出。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/agents.py#L157"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

记录最终返回值对应的完整模型输出。

例如模型原文为 `Final Answer: 2` 时，可在返回值中只保留 `2`，同时将原文留在日志中供调试和观测使用。

## 签名 {#signature}

~~~python
log: str
~~~
