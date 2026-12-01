---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/stream
title: stream
kind: method
descriptionZh: 传入单个输入，流式生成执行序列的输出。
qualifiedName: langchain_core.runnables.base.RunnableSequence.stream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L3845
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

传入单个输入，流式生成执行序列的输出。

## 签名 {#signature}

```python
def stream(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> Iterator[Output]:
    ...
```
