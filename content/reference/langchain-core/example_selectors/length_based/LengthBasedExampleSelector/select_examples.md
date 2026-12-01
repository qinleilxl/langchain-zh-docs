---
title: "select_examples"
kind: "method"
descriptionZh: "根据当前输入的长度，选取预算内的示例。"
qualifiedName: "langchain_core.example_selectors.length_based.LengthBasedExampleSelector.select_examples"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/select_examples"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/length_based.py#L95"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据当前输入的长度，选取预算内的示例。

把当前输入值用空格连接，计算其长度并从 `max_length` 扣除。随后按顺序加入示例，遇到第一个超出剩余预算的示例即停止，不会跳过它再找较短的示例。

## 签名 {#signature}

~~~python
def select_examples(self, input_variables: dict[str, str]) -> list[dict[str, Any]]
~~~

## 参数 {#parameters}

- <span id="input_variables"></span>`input_variables: dict[str, str]`：输入变量字典。键是输入变量名，值是对应的变量值。

## 返回值 {#returns}

`list[dict[str, Any]]`：将用于提示词的示例列表。
