---
source: https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/invoke
title: invoke
kind: method
descriptionZh: 通过 `Runnable` 的运行配置调用字典提示模板，并返回格式化后的字典。
qualifiedName: langchain_core.prompts.dict.DictPromptTemplate.invoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/dict.py#L75
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

通过 `Runnable` 的运行配置调用字典提示模板，并返回格式化后的字典。

## 签名 {#signature}

```python
def invoke(
    self,
    input: dict[str, Any],
    config: RunnableConfig | None=None,
    **kwargs: Any,
) -> dict[str, Any]: ...
```
