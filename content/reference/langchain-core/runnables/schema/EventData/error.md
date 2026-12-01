---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/EventData/error
title: error
kind: attribute
descriptionZh: `Runnable` 执行过程中出现的错误。
qualifiedName: langchain_core.runnables.schema.EventData.error
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L26
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

`Runnable` 执行过程中出现的错误。

只有当 `Runnable` 抛出异常时，才可以使用此字段。

**新增于 `langchain-core` 1.0.0**

## 签名 {#signature}

```python
error: NotRequired[BaseException]
```
