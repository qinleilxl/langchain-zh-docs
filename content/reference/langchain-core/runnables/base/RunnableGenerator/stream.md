---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/stream
title: stream
kind: method
descriptionZh: 将单个输入包装为同步输入流，返回生成的同步输出流。
qualifiedName: langchain_core.runnables.base.RunnableGenerator.stream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4667
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将单个输入包装为同步输入流，返回生成的同步输出流。

## 签名 {#signature}

```python
def stream(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any) -> Iterator[Output]:
    ...
```
