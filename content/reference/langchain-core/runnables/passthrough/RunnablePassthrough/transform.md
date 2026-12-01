---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/transform
title: transform
kind: method
descriptionZh: 流式传出输入；已配置的函数接收汇总结果。
qualifiedName: langchain_core.runnables.passthrough.RunnablePassthrough.transform
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L252
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

流式传出输入；已配置的函数接收汇总结果。

## 签名 {#signature}

```python
def transform(self, input: Iterator[Other], config: RunnableConfig | None=None, **kwargs: Any) -> Iterator[Other]:
    ...
```
