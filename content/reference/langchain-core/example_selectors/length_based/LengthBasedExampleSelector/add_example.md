---
title: "add_example"
kind: "method"
descriptionZh: "将新示例加入示例列表。"
qualifiedName: "langchain_core.example_selectors.length_based.LengthBasedExampleSelector.add_example"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/add_example"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/length_based.py#L66"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将新示例加入示例列表。

还会用 `example_prompt` 格式化该示例，并把计算出的长度追加到 `example_text_lengths`。

## 签名 {#signature}

~~~python
def add_example(self, example: dict[str, str]) -> None
~~~

## 参数 {#parameters}

- <span id="example"></span>`example: dict[str, str]`：示例字典。键是输入变量名，值是对应的变量值。
