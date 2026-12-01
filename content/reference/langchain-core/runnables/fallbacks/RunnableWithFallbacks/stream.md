---
source: https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/stream
title: stream
kind: method
descriptionZh: 流式生成输出，在首次输出前遇到指定异常时尝试后备组件。
qualifiedName: langchain_core.runnables.fallbacks.RunnableWithFallbacks.stream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/fallbacks.py#L464
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

流式生成输出，在首次输出前遇到指定异常时尝试后备组件。

## 签名 {#signature}

```python
def stream(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> Iterator[Output]:
    ...
```
