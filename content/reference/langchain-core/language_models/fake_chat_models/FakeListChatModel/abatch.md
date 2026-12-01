---
source: https://reference.langchain.com/python/langchain-core/language_models/fake_chat_models/FakeListChatModel/abatch
title: abatch
kind: method
descriptionZh: 按输入顺序逐个异步执行，确保模拟响应与输入一一对应。
qualifiedName: langchain_core.language_models.fake_chat_models.FakeListChatModel.abatch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/fake_chat_models.py#L173
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

按输入顺序逐个异步执行，确保模拟响应与输入一一对应。

## 签名 {#signature}

```python
async def abatch(
    self,
    inputs: list[Any],
    config: RunnableConfig | list[RunnableConfig] | None=None,
    *,
    return_exceptions: bool=False,
    **kwargs: Any,
) -> list[AIMessage]: ...
```
