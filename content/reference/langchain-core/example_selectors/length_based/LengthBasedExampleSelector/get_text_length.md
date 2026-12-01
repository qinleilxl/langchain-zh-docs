---
title: "get_text_length"
kind: "attribute"
descriptionZh: "计算输入或已格式化示例长度的函数。"
qualifiedName: "langchain_core.example_selectors.length_based.LengthBasedExampleSelector.get_text_length"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/get_text_length"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/length_based.py#L57"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

计算输入或已格式化示例长度的函数。

默认函数按空格或换行符切分，并返回片段数。连续分隔符产生的空片段也会计数；需要限制模型词元时，请提供对应的计数函数。

## 签名 {#signature}

~~~python
get_text_length: Callable[[str], int] = _get_length_based
~~~
