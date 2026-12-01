---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/invoke
title: invoke
kind: method
descriptionZh: 执行已设置的回调函数，并原样返回输入。
qualifiedName: langchain_core.runnables.passthrough.RunnablePassthrough.invoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L225
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

执行已设置的回调函数，并原样返回输入。

## 签名 {#signature}

```python
def invoke(self, input: Other, config: RunnableConfig | None=None, **kwargs: Any) -> Other:
    ...
```
