---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_input_schema
title: get_input_schema
kind: method
descriptionZh: 获取输入模式，优先采用自定义输入类型。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase.get_input_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5953
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取输入模式，优先采用自定义输入类型。

## 签名 {#signature}

```python
def get_input_schema(self, config: RunnableConfig | None=None) -> TypeBaseModel:
    ...
```
