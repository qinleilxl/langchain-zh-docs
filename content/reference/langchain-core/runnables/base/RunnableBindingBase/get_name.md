---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_name
title: get_name
kind: method
descriptionZh: 把名称查询转交给底层组件，并传入可选名称和后缀。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase.get_name
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5931
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

把名称查询转交给底层组件，并传入可选名称和后缀。

## 签名 {#signature}

```python
def get_name(self, suffix: str | None=None, *, name: str | None=None) -> str:
    ...
```
