---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_output_schema
title: get_output_schema
kind: method
descriptionZh: 获取输出模式，优先采用自定义输出类型。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase.get_output_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5959
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取输出模式，优先采用自定义输出类型。

## 签名 {#signature}

```python
def get_output_schema(self, config: RunnableConfig | None=None) -> TypeBaseModel:
    ...
```
