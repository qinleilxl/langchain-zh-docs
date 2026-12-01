---
title: "input_keys"
kind: "attribute"
descriptionZh: "可选的检索字段列表。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity._VectorStoreExampleSelector.input_keys"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/input_keys"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L43"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

可选的检索字段列表。

可选的输入变量名列表。传入非空列表时，只使用选中的输入变量生成检索文本；否则使用所有变量。 所用字段按键名排序，再把各值用空格连接。

## 签名 {#signature}

~~~python
input_keys: list[str] | None = None
~~~
