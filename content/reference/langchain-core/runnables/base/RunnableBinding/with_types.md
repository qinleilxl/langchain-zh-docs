---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding/with_types
title: with_types
kind: method
descriptionZh: 返回采用指定输入类型或输出类型的新绑定组件。
qualifiedName: langchain_core.runnables.base.RunnableBinding.with_types
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L6507
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回采用指定输入类型或输出类型的新绑定组件。

## 签名 {#signature}

```python
def with_types(self, input_type: type[Input] | BaseModel | None=None, output_type: type[Output] | BaseModel | None=None) -> Runnable[Input, Output]:
    ...
```
