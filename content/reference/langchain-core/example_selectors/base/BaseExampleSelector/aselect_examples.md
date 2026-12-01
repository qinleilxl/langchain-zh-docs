---
title: "aselect_examples"
kind: "method"
descriptionZh: "以异步方式根据输入选择要使用的示例。"
qualifiedName: "langchain_core.example_selectors.base.BaseExampleSelector.aselect_examples"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector/aselect_examples"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/base.py#L48"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以异步方式根据输入选择要使用的示例。

默认在执行器中调用子类的同步 `select_examples()`。

## 签名 {#signature}

~~~python
async def aselect_examples(
    self, input_variables: dict[str, str]
) -> list[dict[str, Any]]
~~~

## 参数 {#parameters}

- <span id="input_variables"></span>`input_variables: dict[str, str]`：输入变量字典。键是输入变量名，值是对应的变量值。

## 返回值 {#returns}

`list[dict[str, Any]]`：将用于提示词的示例列表。
