---
source: https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_token_ids
title: get_token_ids
kind: method
descriptionZh: 按顺序返回文本中各 token 的 ID。
qualifiedName: langchain_core.language_models.base.BaseLanguageModel.get_token_ids
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py#L434
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

按顺序返回文本中各 token 的 ID。

## 签名 {#signature}

```python
def get_token_ids(self, text: str) -> list[int]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="text"></span>`text` | `str` | 是 | 要分词的输入字符串。 |

## 返回值 {#returns}

`list[int]`

文本中各 token 的 ID 列表，按 token 出现顺序排列。
