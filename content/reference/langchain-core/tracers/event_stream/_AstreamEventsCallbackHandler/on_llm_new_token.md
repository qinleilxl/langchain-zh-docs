---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/on_llm_new_token"
title: "on_llm_new_token"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.on_llm_new_token"
descriptionZh: "模型产生新输出 token 时处理流式事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L426"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型产生新输出 token 时处理流式事件。

仅在启用流式输出时使用，兼容聊天模型和旧式文本补全 LLM。若迭代器已接管分块，不重复发出事件；否则分别产生 `on_chat_model_stream` 或 `on_llm_stream`。

## 签名 {#signature}

~~~python
@override
async def on_llm_new_token(
    self,
    token: str | list[str | dict[str, Any]],
    *,
    chunk: GenerationChunk | ChatGenerationChunk | None = None,
    run_id: UUID,
    parent_run_id: UUID | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- `token: str | list[str | dict[str, Any]]`：新的 token 字符串，或结构化输出的内容块列表。
- `chunk: GenerationChunk | ChatGenerationChunk | None`：模型流式生成的分块。若有提供，可以使用此分块读取结构化输出。
- `run_id: UUID`：本次运行的 UUID。
- `parent_run_id: UUID | None`：父运行的 UUID；没有父运行时为 `None`。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 异常 {#raises}

`ValueError`：运行类型不是 `llm` 或 `chat_model`。

`AssertionError`：在活动运行映射中找不到指定的运行 ID。
