---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/on_llm_end"
title: "on_llm_end"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.on_llm_end"
descriptionZh: "结束模型运行的追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L488"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

结束模型运行的追踪。

兼容聊天模型和旧式文本补全 LLM，按类型发出 `on_chat_model_end` 或 `on_llm_end` 并移除活动记录。聊天模型输出消息，文本模型输出生成结果和 `llm_output`。

## 签名 {#signature}

~~~python
@override
async def on_llm_end(
    self, response: LLMResult, *, run_id: UUID, **kwargs: Any
) -> None:
~~~

## 参数 {#parameters}

- `response: LLMResult`：模型返回的 `LLMResult`。
- `run_id: UUID`：本次运行的 UUID。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 异常 {#raises}

`ValueError`：运行类型不是 `llm` 或 `chat_model`。
