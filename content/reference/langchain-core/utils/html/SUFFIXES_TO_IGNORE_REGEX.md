---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/utils/html/SUFFIXES_TO_IGNORE_REGEX"
title: "SUFFIXES_TO_IGNORE_REGEX"
qualifiedName: "langchain_core.utils.html.SUFFIXES_TO_IGNORE_REGEX"
descriptionZh: "根据需排除的资源后缀构造的正则表达式片段。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/html.py#L33"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据需排除的资源后缀构造的正则表达式片段。

使用负向前瞻，用于跳过指定后缀之后紧跟引号或片段分隔符的链接。

## 签名 {#signature}

~~~python
SUFFIXES_TO_IGNORE_REGEX = (
    "(?!" + "|".join([re.escape(s) + r"[\#'\"]" for s in SUFFIXES_TO_IGNORE]) + ")"
)
~~~
