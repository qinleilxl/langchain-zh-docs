---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/on_retriever_end"
title: "on_retriever_end"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.on_retriever_end"
descriptionZh: "检索器完成时结束追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L795"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检索器完成时结束追踪。

移除活动记录并发出检索器结束事件，携带输入和找到的文档。

## 签名 {#signature}

~~~python
@override
async def on_retriever_end(
    self, documents: Sequence[Document], *, run_id: UUID, **kwargs: Any
) -> None:
~~~

## 参数 {#parameters}

- `documents: Sequence[Document]`：检索器返回的文档序列。
- `run_id: UUID`：本次运行的 UUID。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。
