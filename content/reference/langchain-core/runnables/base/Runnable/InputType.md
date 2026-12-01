---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType
title: InputType
kind: property
descriptionZh: 此 Runnable 接受的输入类型。
qualifiedName: langchain_core.runnables.base.Runnable.InputType
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L373
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

输入类型。

此 `Runnable` 所接受的输入类型，以类型注解表示。

## 签名 {#signature}

```python
InputType: type[Input]
```

## 异常 {#raises}

如果无法推断输入类型，会抛出 `TypeError`。
