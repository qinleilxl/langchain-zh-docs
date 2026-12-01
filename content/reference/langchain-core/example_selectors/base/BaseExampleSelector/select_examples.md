---
title: "select_examples"
kind: "method"
descriptionZh: "根据输入选择要使用的示例。"
qualifiedName: "langchain_core.example_selectors.base.BaseExampleSelector.select_examples"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector/select_examples"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/base.py#L36"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据输入选择要使用的示例。

这是抽象方法，由子类决定选择规则。

## 签名 {#signature}

~~~python
@abstractmethod
def select_examples(self, input_variables: dict[str, str]) -> list[dict[str, Any]]
~~~

## 参数 {#parameters}

- <span id="input_variables"></span>`input_variables: dict[str, str]`：输入变量字典。键是输入变量名，值是对应的变量值。

## 返回值 {#returns}

`list[dict[str, Any]]`：将用于提示词的示例列表。
