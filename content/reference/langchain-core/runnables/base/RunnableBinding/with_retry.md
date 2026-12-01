---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding/with_retry
title: with_retry
kind: method
descriptionZh: 用重试策略包装被绑定的组件，保留当前配置及已绑定参数。
qualifiedName: langchain_core.runnables.base.RunnableBinding.with_retry
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L6526
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用重试策略包装被绑定的组件，保留当前配置及已绑定参数。

## 签名 {#signature}

```python
def with_retry(self, **kwargs: Any) -> Runnable[Input, Output]:
    ...
```
