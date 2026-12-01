---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/metadata
title: metadata
kind: attribute
descriptionZh: 生成此事件的 `Runnable` 所关联的元数据。
qualifiedName: langchain_core.runnables.schema.BaseStreamEvent.metadata
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L138
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

生成此事件的 `Runnable` 所关联的元数据。

可以使用以下方式将元数据绑定到 `Runnable`：

`.with_config({"metadata": { "foo": "bar" }})`

或者在运行时传入：

`.astream_events(..., {"metadata": {"foo": "bar"}})`.

## 签名 {#signature}

```python
metadata: NotRequired[dict[str, Any]]
```
