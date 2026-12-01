---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/_RootEventFilter/include_event
title: include_event
kind: method
descriptionZh: 判断是否应将事件纳入结果。
qualifiedName: langchain_core.runnables.utils._RootEventFilter.include_event
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L736
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

判断是否应将事件纳入结果。

## 签名 {#signature}

```python
def include_event(self, event: StreamEvent, root_type: str) -> bool:
    ...
```
