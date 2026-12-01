---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseLLMOutputParser"
title: "BaseLLMOutputParser"
kind: "class"
descriptionZh: "用于解析模型输出的抽象基类。"
qualifiedName: "langchain_core.output_parsers.base.BaseLLMOutputParser"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/base.py#L34"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于解析模型输出的抽象基类。

## 签名 {#signature}

```python
BaseLLMOutputParser()
```

## 继承关系 {#extends}

- `ABC`
- `Generic[T]`

## 方法 {#methods}

- <span id="member-parse_result-0"></span>[`parse_result()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseLLMOutputParser/parse_result)：将一组候选的模型 `Generation` 对象解析为指定格式。
- <span id="member-aparse_result-1"></span>[`aparse_result()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseLLMOutputParser/aparse_result)：将一组候选的模型 `Generation` 对象解析为指定格式。
