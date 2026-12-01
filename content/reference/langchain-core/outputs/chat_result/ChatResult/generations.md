---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/outputs/chat_result/ChatResult/generations"
title: "generations"
qualifiedName: "langchain_core.outputs.chat_result.ChatResult.generations"
descriptionZh: "聊天模型返回的候选结果列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/chat_result.py#L23"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

聊天模型返回的候选结果列表。

同一个输入提示可对应多个候选结果，每个候选项都是 [`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)。

## 签名 {#signature}

~~~python
generations: list[ChatGeneration]
~~~
