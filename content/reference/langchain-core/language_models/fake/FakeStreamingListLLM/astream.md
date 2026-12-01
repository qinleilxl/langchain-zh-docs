---
source: https://reference.langchain.com/python/langchain-core/language_models/fake/FakeStreamingListLLM/astream
title: astream
kind: method
descriptionZh: 异步流出模拟响应，并可在分块之间休眠或按设置触发错误。
qualifiedName: langchain_core.language_models.fake.FakeStreamingListLLM.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/fake.py#L118
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步流出模拟响应，并可在分块之间休眠或按设置触发错误。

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
