---
source: https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/batch
title: batch
kind: method
descriptionZh: 批量运行 LLM，按输入顺序返回结果。
qualifiedName: langchain_core.language_models.llms.BaseLLM.batch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/llms.py#L420
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

批量运行 LLM，按输入顺序返回结果。

## 签名 {#signature}

```python
def batch(
    self,
    inputs: list[LanguageModelInput],
    config: RunnableConfig | list[RunnableConfig] | None=None,
    *,
    return_exceptions: bool=False,
    **kwargs: Any,
) -> list[str]: ...
```
