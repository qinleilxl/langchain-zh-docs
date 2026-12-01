---
title: "vectorstore"
kind: "attribute"
descriptionZh: "保存示例文本和元数据的向量存储。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity._VectorStoreExampleSelector.vectorstore"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/vectorstore"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L34"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存示例文本和元数据的向量存储。

向量存储中的文档元数据保存原始示例字段。检索得到文档后，选择器从元数据中还原示例；`input_keys` 控制哪些字段参与检索，`example_keys` 控制哪些字段出现在结果里。

## 签名 {#signature}

~~~python
vectorstore: VectorStore
~~~
