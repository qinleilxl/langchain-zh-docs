---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/tags
title: tags
kind: attribute
descriptionZh: 生成此事件的 `Runnable` 所关联的标签。
qualifiedName: langchain_core.runnables.schema.BaseStreamEvent.tags
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L130
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

生成此事件的 `Runnable` 所关联的标签。

标签总是从父级 `Runnable` 对象继承。

可以通过 `.with_config({"tags": ["hello"]})` 把标签绑定到 `Runnable`，或在运行时通过 `.astream_events(..., {"tags": ["hello"]})` 传入。

## 签名 {#signature}

```python
tags: NotRequired[list[str]]
```
