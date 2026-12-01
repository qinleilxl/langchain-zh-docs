---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_tool_end"
title: "on_tool_end"
qualifiedName: "langchain_core.tracers.base.AsyncBaseTracer.on_tool_end"
descriptionZh: "完成工具运行的追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L807"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

完成工具运行的追踪。

在运行记录中保存工具输出并结束追踪。

此方法为异步回调。

## 签名 {#signature}

~~~python
@override
async def on_tool_end(
    self,
    output: Any,
    *,
    run_id: UUID,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- `output: Any`：本次运行的输出。
- `run_id: UUID`：本次运行的 UUID。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

异步处理运行事件，正常结束时不提供返回值。
