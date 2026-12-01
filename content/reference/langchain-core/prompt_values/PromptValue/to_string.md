---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/to_string"
title: "to_string"
qualifiedName: "langchain_core.prompt_values.PromptValue.to_string"
descriptionZh: "将提示值转换为字符串。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L45"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将提示值转换为字符串。

抽象方法，由具体子类实现，供需要纯文本输入的模型使用。

## 签名 {#signature}

~~~python
@abstractmethod
def to_string(self) -> str:
~~~

## 返回值 {#returns}

`str`：提示的文本表示。
