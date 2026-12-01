---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_llm_end"
title: "on_llm_end"
qualifiedName: "langchain_core.tracers.base.BaseTracer.on_llm_end"
descriptionZh: "结束 LLM 或聊天模型的追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L207"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

结束 LLM 或聊天模型的追踪。

两类模型共用此结束回调。聊天模型由 `on_chat_model_start` 开始，没有 `on_chat_model_end`；为兼容回调 API，统一由此方法处理完成。

## 签名 {#signature}

~~~python
@override
def on_llm_end(self, response: LLMResult, *, run_id: UUID, **kwargs: Any) -> Run:
~~~

## 参数 {#parameters}

- <span id="response"></span>`response: LLMResult`：模型返回的 `LLMResult`。
- <span id="run_id"></span>`run_id: UUID`：本次运行的 UUID。
- <span id="kwargs"></span>`**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

由此回调创建或更新的 `Run`。
