---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/utils/html/DEFAULT_LINK_REGEX"
title: "DEFAULT_LINK_REGEX"
qualifiedName: "langchain_core.utils.html.DEFAULT_LINK_REGEX"
descriptionZh: "从 HTML 文本提取链接时使用的默认正则表达式。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/html.py#L41"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从 HTML 文本提取链接时使用的默认正则表达式。

匹配带引号的 `href` 值。捕获到的链接省略片段，前缀和资源后缀由本模块的两个正则片段决定。

## 签名 {#signature}

~~~python
DEFAULT_LINK_REGEX = (
    rf"href=[\"']{PREFIXES_TO_IGNORE_REGEX}((?:{SUFFIXES_TO_IGNORE_REGEX}.)*?)[\#'\"]"
)
~~~
