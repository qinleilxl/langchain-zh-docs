---
source: https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt/get_lc_namespace
title: get_lc_namespace
kind: method
descriptionZh: 获取 LangChain 对象所属的命名空间。
qualifiedName: langchain_core.prompts.structured.StructuredPrompt.get_lc_namespace
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/structured.py#L84
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取 LangChain 对象所属的命名空间。

例如，若类为 `langchain.llms.openai.OpenAI`，命名空间就是 `["langchain", "llms", "openai"]`。

## 签名 {#signature}

```python
@classmethod
def get_lc_namespace(cls) -> list[str]: ...
```

## 返回值 {#returns}

`list[str]`

LangChain 对象的命名空间。
