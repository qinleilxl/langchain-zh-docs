---
source: https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig/run_id
title: run_id
kind: attribute
descriptionZh: 此次调用在追踪器里对应运行的唯一标识符。
qualifiedName: langchain_core.runnables.config.RunnableConfig.run_id
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L124
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

此次调用在追踪器里对应运行的唯一标识符。

未提供时会生成新的 UUID。

## 签名 {#signature}

```python
run_id: uuid.UUID | None
```
