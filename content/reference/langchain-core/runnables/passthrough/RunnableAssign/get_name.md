---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnableAssign/get_name
title: get_name
kind: method
descriptionZh: 返回显式名称，或用映射器的分支名称生成组件名称。
qualifiedName: langchain_core.runnables.passthrough.RunnableAssign.get_name
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L421
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回显式名称，或用映射器的分支名称生成组件名称。

## 签名 {#signature}

```python
def get_name(self, suffix: str | None=None, *, name: str | None=None) -> str:
    ...
```
