---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_chain_end"
title: "on_chain_end"
qualifiedName: "langchain_core.tracers.base.BaseTracer.on_chain_end"
descriptionZh: "完成链运行的追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L305"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

完成链运行的追踪。

保存输出；如果此回调提供了完整输入，也会更新输入。

## 签名 {#signature}

~~~python
@override
def on_chain_end(
    self,
    outputs: dict[str, Any],
    *,
    run_id: UUID,
    inputs: dict[str, Any] | None = None,
    **kwargs: Any,
) -> Run:
~~~

## 参数 {#parameters}

- <span id="outputs"></span>`outputs: dict[str, Any]`：链运行返回的输出。
- <span id="run_id"></span>`run_id: UUID`：本次运行的 UUID。
- <span id="inputs"></span>`inputs: dict[str, Any] | None`：运行的输入。部分回调允许在结束时补充完整输入。
- <span id="kwargs"></span>`**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

由此回调创建或更新的 `Run`。
