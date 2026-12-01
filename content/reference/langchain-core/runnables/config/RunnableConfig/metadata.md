---
source: https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig/metadata
title: metadata
kind: attribute
descriptionZh: 此次调用及其子调用的元数据，例如链调用语言模型时的元数据。
qualifiedName: langchain_core.runnables.config.RunnableConfig.metadata
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L86
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

此次调用及其子调用的元数据，例如链调用语言模型时的元数据。

键应为字符串，值应能序列化为 JSON。

## 签名 {#signature}

```python
metadata: dict[str, Any]
```
