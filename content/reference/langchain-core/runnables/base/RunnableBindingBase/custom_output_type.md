---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/custom_output_type
title: custom_output_type
kind: attribute
descriptionZh: 使用自定义类型覆盖底层 `Runnable` 的输出类型。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase.custom_output_type
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5875
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

使用自定义类型覆盖底层 `Runnable` 的输出类型。

可以使用 Pydantic 模型，也可以使用类型注解，如 `list[str]`。

## 签名 {#signature}

```python
custom_output_type: Any | None = None
```
