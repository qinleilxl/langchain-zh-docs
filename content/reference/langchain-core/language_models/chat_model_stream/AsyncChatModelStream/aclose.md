---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/aclose
title: aclose
kind: method
descriptionZh: 取消后台生产任务并释放资源。
qualifiedName: langchain_core.language_models.chat_model_stream.AsyncChatModelStream.aclose
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L1478
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

取消后台生产任务并释放资源。

如果消费者在中途取消或提前退出迭代，生产任务仍会继续驱动供应商的 HTTP 调用直至结束，因为 `asyncio.Task` 不会自动随等待方取消。调用此方法可显式取消生产任务；此时流会以 `CancelledError` 进入错误状态。

如果流已经成功产出消息（例如执行 `await stream.output` 之后），生产任务可能仍在执行流结束后的工作，例如 `on_llm_end` 回调。这时 `aclose()` 会等待该任务完成。若把已成功的运行改为取消，结束回调就会丢失，跟踪记录也会出错。

此方法具有幂等性，可以多次调用，包括流正常结束之后。异步上下文管理器也会在 `__aexit__` 时调用它。

## 签名 {#signature}

```python
async def aclose(self) -> None: ...
```
