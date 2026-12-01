---
title: "aadd_example"
kind: "method"
descriptionZh: "以异步方式向向量存储添加一条新示例。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity._VectorStoreExampleSelector.aadd_example"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/aadd_example"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L85"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以异步方式向向量存储添加一条新示例。

按照 `input_keys` 生成要嵌入的文本，把原示例作为元数据，随后等待 `vectorstore.aadd_texts()` 完成。

## 签名 {#signature}

~~~python
async def aadd_example(self, example: dict[str, str]) -> str
~~~

## 参数 {#parameters}

- <span id="example"></span>`example: dict[str, str]`：示例字典。键是输入变量名，值是对应的变量值。

## 返回值 {#returns}

`str`：新增示例在向量存储中的 ID。

## 异常 {#raises}

`KeyError`：示例缺少非空 `input_keys` 中选定的键。
