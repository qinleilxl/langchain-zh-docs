---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_llm_new_token"
title: "on_llm_new_token"
qualifiedName: "langchain_core.tracers.base.AsyncBaseTracer.on_llm_new_token"
descriptionZh: "模型输出新的 token 时更新运行。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L645"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型输出新的 token 时更新运行。

仅在启用流式输出时可用。支持字符串 token，也支持结构化输出的内容块列表。

此方法为异步回调。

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

## 返回值 {#returns}

异步处理运行事件，正常结束时不提供返回值。
