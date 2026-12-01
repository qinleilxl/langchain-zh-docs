---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnableAssign/invoke
title: invoke
kind: method
descriptionZh: 计算映射结果，并将新字段合并到原字典。
qualifiedName: langchain_core.runnables.passthrough.RunnableAssign.invoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L504
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

计算映射结果，并将新字段合并到原字典。

## 签名 {#signature}

```python
def invoke(self, input: dict[str, Any], config: RunnableConfig | None=None, **kwargs: Any) -> dict[str, Any]:
    ...
```
