---
title: "example_text_lengths"
kind: "attribute"
descriptionZh: "每条格式化后示例的长度，顺序与 examples 一致。"
qualifiedName: "langchain_core.example_selectors.length_based.LengthBasedExampleSelector.example_text_lengths"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/example_text_lengths"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/length_based.py#L63"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

每条格式化后示例的长度，顺序与 `examples` 一致。

默认创建空列表；模型完成初始化时会计算长度。如果传入了非空列表，初始化逻辑会直接沿用。

## 签名 {#signature}

~~~python
example_text_lengths: list[int] = Field(default_factory=list)
~~~
