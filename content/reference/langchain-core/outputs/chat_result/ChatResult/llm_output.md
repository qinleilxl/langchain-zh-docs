---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/outputs/chat_result/ChatResult/llm_output"
title: "llm_output"
qualifiedName: "langchain_core.outputs.chat_result.ChatResult.llm_output"
descriptionZh: "模型提供商返回的额外信息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/chat_result.py#L30"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型提供商返回的额外信息。

这是未标准化的自由格式字典。不同提供商的键可能不同，同一提供商的键也可能随时间变化。建议优先使用 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 上的标准字段。

## 签名 {#signature}

~~~python
llm_output: dict[str, Any] | None = None
~~~
