---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/generate_prompt
title: generate_prompt
kind: method
descriptionZh: 向聊天模型传入一组提示值并返回生成结果。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.generate_prompt
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L1911
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

向聊天模型传入一组提示值并返回生成结果。

## 签名 {#signature}

```python
def generate_prompt(
    self,
    prompts: list[PromptValue],
    stop: list[str] | None=None,
    callbacks: Callbacks=None,
    **kwargs: Any,
) -> LLMResult: ...
```
