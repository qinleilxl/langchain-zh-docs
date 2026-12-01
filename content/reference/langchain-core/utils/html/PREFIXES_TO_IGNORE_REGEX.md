---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/utils/html/PREFIXES_TO_IGNORE_REGEX"
title: "PREFIXES_TO_IGNORE_REGEX"
qualifiedName: "langchain_core.utils.html.PREFIXES_TO_IGNORE_REGEX"
descriptionZh: "根据需排除的链接前缀构造的正则表达式片段。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/html.py#L37"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据需排除的链接前缀构造的正则表达式片段。

使用负向前瞻排除 [`PREFIXES_TO_IGNORE`](https://reference.langchain.com/python/langchain-core/utils/html/PREFIXES_TO_IGNORE) 中的前缀。

## 签名 {#signature}

~~~python
PREFIXES_TO_IGNORE_REGEX = (
    "(?!" + "|".join([re.escape(s) for s in PREFIXES_TO_IGNORE]) + ")"
)
~~~
