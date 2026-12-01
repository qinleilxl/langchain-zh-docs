---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts
title: get_prompts
kind: method
descriptionZh: 返回此 `Runnable` 使用的提示模板列表。
qualifiedName: langchain_core.runnables.base.Runnable.get_prompts
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L678
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回此 `Runnable` 使用的提示模板列表。

## 签名 {#signature}

```python
def get_prompts(self, config: RunnableConfig | None=None) -> list[BasePromptTemplate[Any]]:
    ...
```
