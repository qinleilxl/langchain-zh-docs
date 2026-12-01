---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/Addable
title: Addable
kind: attribute
descriptionZh: 仅限支持加法协议的对象的类型变量。
qualifiedName: langchain_core.runnables.utils.Addable
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L543
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

仅限支持加法协议的对象的类型变量。

## 签名 {#signature}

```python
Addable = TypeVar('Addable', bound=SupportsAdd[Any, Any])
```
