---
source: https://reference.langchain.com/python/deepagents/backends/utils/regex_literal_hint
title: regex_literal_hint
kind: function
descriptionZh: 模式看起来像不受支持的正则表达式时，提示应改用字面文本搜索。
qualifiedName: deepagents.backends.utils.regex_literal_hint
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L1229
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

模式看起来像不受支持的正则表达式时，提示应改用字面文本搜索。

`grep` 按字面匹配，因此正则元字符会按原字符搜索，可能没有结果。此函数只检查模式本身；调用方通常仅在没有匹配时才调用它。

## 签名 {#signature}

```python
def regex_literal_hint(pattern: str) -> str | None: ...
```

## 参数 {#parameters}

- <span id="pattern"></span>`pattern`：要检查是否含正则表达式特征的字面 grep 模式。

## 返回值 {#returns}

若发现正则特征，返回单行提示，否则返回 `None`。
