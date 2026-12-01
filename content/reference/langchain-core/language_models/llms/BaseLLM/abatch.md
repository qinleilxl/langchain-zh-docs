---
source: https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/abatch
title: abatch
kind: method
descriptionZh: 异步批量运行 LLM，按输入顺序返回结果。
qualifiedName: langchain_core.language_models.llms.BaseLLM.abatch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/llms.py#L467
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步批量运行 LLM，按输入顺序返回结果。

## 签名 {#signature}

```python
async def abatch(
    self,
    inputs: list[LanguageModelInput],
    config: RunnableConfig | list[RunnableConfig] | None=None,
    *,
    return_exceptions: bool=False,
    **kwargs: Any,
) -> list[str]: ...
```
