---
source: https://reference.langchain.com/python/langchain-core/language_models/base/get_tokenizer
title: get_tokenizer
kind: function
descriptionZh: 获取 GPT-2 分词器实例。
qualifiedName: langchain_core.language_models.base.get_tokenizer
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py#L91
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取 GPT-2 分词器实例。

结果会缓存，避免每次调用都重新加载分词器。

## 签名 {#signature}

```python
def get_tokenizer() -> Any: ...
```

## 返回值 {#returns}

`Any`

GPT-2 分词器实例。

## 异常 {#raises}

- `ImportError`：未安装 `transformers` 软件包。
