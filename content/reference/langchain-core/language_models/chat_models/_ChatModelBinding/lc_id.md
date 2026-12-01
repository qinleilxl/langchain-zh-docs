---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/_ChatModelBinding/lc_id
title: lc_id
kind: method
descriptionZh: 序列化为 `RunnableBinding`。
qualifiedName: langchain_core.language_models.chat_models._ChatModelBinding.lc_id
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L2628
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

序列化为 `RunnableBinding`。

此类在运行时的行为与 `RunnableBinding` 完全相同。保持序列化 ID 不变，可继续使用现有快照和加载映射，无须注册新条目。

## 签名 {#signature}

```python
@classmethod
def lc_id(cls) -> list[str]: ...
```
