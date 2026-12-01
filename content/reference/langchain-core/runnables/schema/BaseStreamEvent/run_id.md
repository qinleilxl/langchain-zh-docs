---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/run_id
title: run_id
kind: attribute
descriptionZh: 随机生成的标识符，用于追踪该 `Runnable` 的运行。
qualifiedName: langchain_core.runnables.schema.BaseStreamEvent.run_id
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L124
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

随机生成的标识符，用于追踪该 `Runnable` 的运行。

父级 `Runnable` 执行时调用的每个子级 `Runnable` 都有自己的唯一 ID。

## 签名 {#signature}

```python
run_id: str
```
