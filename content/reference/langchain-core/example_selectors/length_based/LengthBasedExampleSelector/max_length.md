---
title: "max_length"
kind: "attribute"
descriptionZh: "用于选择示例的总长度上限。"
qualifiedName: "langchain_core.example_selectors.length_based.LengthBasedExampleSelector.max_length"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/max_length"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/length_based.py#L60"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于选择示例的总长度上限。

先扣除当前输入的长度，再用剩余预算接收示例。该选择器不单独计算提示词前缀、后缀或示例间分隔符的长度。

## 签名 {#signature}

~~~python
max_length: int = 2048
~~~
