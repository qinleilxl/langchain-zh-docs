---
title: "add_example"
kind: "method"
descriptionZh: "将一个新示例加入存储。"
qualifiedName: "langchain_core.example_selectors.base.BaseExampleSelector.add_example"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector/add_example"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/base.py#L12"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将一个新示例加入存储。

这是抽象方法，由子类定义如何存储示例以及返回什么。

## 签名 {#signature}

~~~python
@abstractmethod
def add_example(self, example: dict[str, str]) -> Any
~~~

## 参数 {#parameters}

- <span id="example"></span>`example: dict[str, str]`：示例字典。键是输入变量名，值是对应的变量值。

## 返回值 {#returns}

`Any`：返回值由具体实现决定。
