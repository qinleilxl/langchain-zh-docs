---
source: https://reference.langchain.com/python/langchain-core/prompts/loading/type_to_loader_dict
title: type_to_loader_dict
kind: attribute
descriptionZh: 将配置的 `_type` 值映射到相应的提示加载函数。
qualifiedName: langchain_core.prompts.loading.type_to_loader_dict
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/loading.py#L292
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将配置的 `_type` 值映射到相应的提示加载函数。

## 签名 {#signature}

```python
type_to_loader_dict: dict[str, Callable[..., BasePromptTemplate[str]]] = {'prompt': _load_prompt, 'few_shot': _load_few_shot_prompt, 'chat': _load_chat_prompt}
```
