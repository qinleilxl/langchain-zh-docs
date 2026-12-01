---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/get_output_schema
title: get_output_schema
kind: method
descriptionZh: 生成列表输出的模式，每个元素使用底层组件的输出模式。
qualifiedName: langchain_core.runnables.base.RunnableEachBase.get_output_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5610
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

生成列表输出的模式，每个元素使用底层组件的输出模式。

## 签名 {#signature}

```python
def get_output_schema(self, config: RunnableConfig | None=None) -> type[BaseModel]:
    ...
```
