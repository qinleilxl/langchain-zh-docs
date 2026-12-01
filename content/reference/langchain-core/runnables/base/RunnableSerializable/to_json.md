---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json
title: to_json
kind: method
descriptionZh: 将 `Runnable` 序列化为 JSON。
qualifiedName: langchain_core.runnables.base.RunnableSerializable.to_json
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L2861
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将 `Runnable` 序列化为 JSON。

## 签名 {#signature}

```python
def to_json(self) -> SerializedConstructor | SerializedNotImplemented:
    ...
```

## 返回值 {#returns}

`SerializedConstructor | SerializedNotImplemented`

`Runnable` 的可 JSON 序列化表示。
