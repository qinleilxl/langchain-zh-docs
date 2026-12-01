---
source: https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens
title: get_num_tokens
kind: method
descriptionZh: 获取文本中的 token 数。
qualifiedName: langchain_core.language_models.base.BaseLanguageModel.get_num_tokens
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py#L448
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取文本中的 token 数。

可用于检查输入能否放进模型的上下文窗口。

各模型的实现应重写此方法，用模型自己的分词器准确统计 token 数。

## 签名 {#signature}

```python
def get_num_tokens(self, text: str) -> int: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="text"></span>`text` | `str` | 是 | 要分词的输入字符串。 |

## 返回值 {#returns}

`int`

文本中的 token 总数（整数）。
