---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream
title: astream
kind: method
descriptionZh: 异步运行聊天模型并逐段产出 AI 消息分块。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L900
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步运行聊天模型并逐段产出 AI 消息分块。

## 签名 {#signature}

```python
async def astream(
    self,
    input: LanguageModelInput,
    config: RunnableConfig | None=None,
    *,
    stop: list[str] | None=None,
    **kwargs: Any,
) -> AsyncIterator[AIMessageChunk]: ...
```
