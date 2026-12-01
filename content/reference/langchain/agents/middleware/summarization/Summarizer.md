---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/summarization/Summarizer"
title: "Summarizer"
qualifiedName: "langchain.agents.middleware.summarization.Summarizer"
descriptionZh: "对被选中进行归纳的消息生成摘要。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L42"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

对被选中进行归纳的消息生成摘要。

可以是聊天模型（或模型字符串），通过摘要提示词生成摘要；也可以是接收消息并返回摘要文本的 `Runnable` 或可调用对象。

## 签名 {#signature}

```python
Summarizer = str | BaseChatModel | Runnable[list[AnyMessage], str] | Callable[[list[AnyMessage]], str] | Callable[[list[AnyMessage]], Coroutine[Any, Any, str]]
```
