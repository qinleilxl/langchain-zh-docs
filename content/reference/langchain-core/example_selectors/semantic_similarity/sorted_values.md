---
title: "sorted_values"
kind: "function"
descriptionZh: "按字典键的顺序取出各键对应的值。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity.sorted_values"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/sorted_values"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L18"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按字典键的顺序取出各键对应的值。

对键排序后依次读取对应的值；不会对值本身排序，也不会修改原字典。

## 签名 {#signature}

~~~python
def sorted_values(values: dict[str, str]) -> list[str]
~~~

## 参数 {#parameters}

- <span id="values"></span>`values: dict[str, str]`：输入变量字典。键是输入变量名，值是对应的变量值。

## 返回值 {#returns}

`list[str]`：按键排序后的值列表。
