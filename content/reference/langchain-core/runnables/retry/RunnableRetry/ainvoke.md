---
source: https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步执行被包装的组件，并按配置处理失败重试。
qualifiedName: langchain_core.runnables.retry.RunnableRetry.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/retry.py#L228
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步执行被包装的组件，并按配置处理失败重试。

## 签名 {#signature}

```python
async def ainvoke(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any) -> Output:
    ...
```
