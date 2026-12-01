---
source: https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig/callbacks
title: callbacks
kind: attribute
descriptionZh: 此次调用及其子调用的回调，例如链调用语言模型时的回调。
qualifiedName: langchain_core.runnables.config.RunnableConfig.callbacks
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L92
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

此次调用及其子调用的回调，例如链调用语言模型时的回调。

标签会传给所有回调，元数据会传给处理开始事件的 `handle*Start` 回调。

## 签名 {#signature}

```python
callbacks: Callbacks
```
