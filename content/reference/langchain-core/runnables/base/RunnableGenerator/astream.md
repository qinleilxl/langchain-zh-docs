---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/astream
title: astream
kind: method
descriptionZh: 将单个输入包装为异步输入流，返回生成的异步输出流。
qualifiedName: langchain_core.runnables.base.RunnableGenerator.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4700
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将单个输入包装为异步输入流，返回生成的异步输出流。

## 签名 {#signature}

```python
def astream(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any) -> AsyncIterator[Output]:
    ...
```
