---
source: https://reference.langchain.com/python/langchain-core/messages/utils/AnyMessage
title: AnyMessage
kind: attribute
descriptionZh: 表示已定义的各种消息和消息分块类型。
qualifiedName: langchain_core.messages.utils.AnyMessage
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L86
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

表示已定义的各种消息和消息分块类型。

## 签名 {#signature}

```python
AnyMessage = Annotated[Annotated[AIMessage, Tag(tag='ai')] | Annotated[HumanMessage, Tag(tag='human')] | Annotated[ChatMessage, Tag(tag='chat')] | Annotated[SystemMessage, Tag(tag='system')] | Annotated[FunctionMessage, Tag(tag='function')] | Annotated[ToolMessage, Tag(tag='tool')] | Annotated[AIMessageChunk, Tag(tag='AIMessageChunk')] | Annotated[HumanMessageChunk, Tag(tag='HumanMessageChunk')] | Annotated[ChatMessageChunk, Tag(tag='ChatMessageChunk')] | Annotated[SystemMessageChunk, Tag(tag='SystemMessageChunk')] | Annotated[FunctionMessageChunk, Tag(tag='FunctionMessageChunk')] | Annotated[ToolMessageChunk, Tag(tag='ToolMessageChunk')], Field(discriminator=Discriminator(_get_type))]
```

## 相关指南 {#related-docs}

- [评估复杂智能体](https://docs.langchain.com/langsmith/evaluate-complex-agent)
- [快速入门](https://docs.langchain.com/oss/python/langgraph/quickstart)
- [运行时](https://docs.langchain.com/oss/python/langchain/runtime)
- [流式传输](https://docs.langchain.com/oss/python/langchain/streaming)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1)
