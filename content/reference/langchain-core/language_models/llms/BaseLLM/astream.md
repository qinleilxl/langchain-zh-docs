---
source: https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/astream
title: astream
kind: method
descriptionZh: 异步流出 LLM 的生成文本。
qualifiedName: langchain_core.language_models.llms.BaseLLM.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/llms.py#L583
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步流出 LLM 的生成文本。

## 签名 {#signature}

```python
async def astream(
    self,
    input: LanguageModelInput,
    config: RunnableConfig | None=None,
    *,
    stop: list[str] | None=None,
    **kwargs: Any,
) -> AsyncIterator[str]: ...
```
