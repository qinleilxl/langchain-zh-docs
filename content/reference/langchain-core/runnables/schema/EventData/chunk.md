---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/EventData/chunk
title: chunk
kind: attribute
descriptionZh: 生成此事件的流式输出片段。
qualifiedName: langchain_core.runnables.schema.EventData.chunk
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L42
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

生成此事件的流式输出片段。

输出片段通常支持相加。将这些片段累加后，应得到生成该事件的 `Runnable` 的输出。

## 签名 {#signature}

```python
chunk: Any
```
