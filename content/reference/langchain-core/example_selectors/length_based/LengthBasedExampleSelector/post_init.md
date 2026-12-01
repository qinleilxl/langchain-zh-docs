---
title: "post_init"
kind: "method"
descriptionZh: "在模型初始化后格式化示例并计算长度。"
qualifiedName: "langchain_core.example_selectors.length_based.LengthBasedExampleSelector.post_init"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/post_init"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/length_based.py#L86"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在模型初始化后格式化示例并计算长度。

这是 Pydantic 的初始化后验证器。若 `example_text_lengths` 已非空，直接沿用，不重新格式化；否则使用 `example_prompt` 格式化每条示例，再用 `get_text_length` 计算长度。

## 签名 {#signature}

~~~python
@model_validator(mode='after')
def post_init(self) -> Self
~~~

## 返回值 {#returns}

`Self`：已完成初始化的选择器本身。
