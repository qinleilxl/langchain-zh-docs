---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/on_chain_end"
title: "on_chain_end"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.on_chain_end"
descriptionZh: "结束链运行的追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L597"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

结束链运行的追踪。

移除活动运行并发送结束事件，带上最终输出和可取得的输入。如果输入先前未完整记录，会优先使用结束回调的输入。

## 签名 {#signature}

~~~python
@override
async def on_chain_end(
    self,
    outputs: dict[str, Any],
    *,
    run_id: UUID,
    inputs: dict[str, Any] | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- `outputs: dict[str, Any]`：链运行返回的输出。
- `run_id: UUID`：本次运行的 UUID。
- `inputs: dict[str, Any] | None`：运行的输入。部分回调允许在结束时补充完整输入。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。
