---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步调用聊天模型并返回一条 AI 消息。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L542
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步调用聊天模型并返回一条 AI 消息。

## 签名 {#signature}

```python
async def ainvoke(
    self,
    input: LanguageModelInput,
    config: RunnableConfig | None=None,
    *,
    stop: list[str] | None=None,
    **kwargs: Any,
) -> AIMessage: ...
```
