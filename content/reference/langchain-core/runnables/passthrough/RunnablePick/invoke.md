---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePick/invoke
title: invoke
kind: method
descriptionZh: 从字典输入中提取指定的键所对应的值。
qualifiedName: langchain_core.runnables.passthrough.RunnablePick.invoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L764
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从字典输入中提取指定的键所对应的值。

## 签名 {#signature}

```python
def invoke(self, input: dict[str, Any], config: RunnableConfig | None=None, **kwargs: Any) -> Any:
    ...
```
