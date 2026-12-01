---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/EventData/output
title: output
kind: attribute
descriptionZh: 生成此事件的 `Runnable` 的输出。
qualifiedName: langchain_core.runnables.schema.EventData.output
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L33
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

生成此事件的 `Runnable` 的输出。

只有在 `Runnable` 结束时才能获得输出。

多数 `Runnable` 的输出可以从 `chunk` 字段推导出来。聊天模型等特殊组件可能例外，它们可能返回更多信息。

## 签名 {#signature}

```python
output: Any
```
