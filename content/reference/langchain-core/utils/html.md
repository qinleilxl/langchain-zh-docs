---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/utils/html"
title: "html"
qualifiedName: "langchain_core.utils.html"
descriptionZh: "从 HTML 文本提取链接，并提供 URL 转换和过滤工具。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/html.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从 HTML 文本提取链接，并提供 URL 转换和过滤工具。

## 属性 {#properties}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langchain-core/utils/html/logger)：本模块用于报告链接解析失败的日志记录器。
- <span id="member-PREFIXES_TO_IGNORE-1"></span>[`PREFIXES_TO_IGNORE`](https://reference.langchain.com/python/langchain-core/utils/html/PREFIXES_TO_IGNORE)：默认链接正则表达式排除的链接前缀。
- <span id="member-SUFFIXES_TO_IGNORE-2"></span>[`SUFFIXES_TO_IGNORE`](https://reference.langchain.com/python/langchain-core/utils/html/SUFFIXES_TO_IGNORE)：默认链接正则表达式排除的资源后缀。
- <span id="member-SUFFIXES_TO_IGNORE_REGEX-3"></span>[`SUFFIXES_TO_IGNORE_REGEX`](https://reference.langchain.com/python/langchain-core/utils/html/SUFFIXES_TO_IGNORE_REGEX)：根据需排除的资源后缀构造的正则表达式片段。
- <span id="member-PREFIXES_TO_IGNORE_REGEX-4"></span>[`PREFIXES_TO_IGNORE_REGEX`](https://reference.langchain.com/python/langchain-core/utils/html/PREFIXES_TO_IGNORE_REGEX)：根据需排除的链接前缀构造的正则表达式片段。
- <span id="member-DEFAULT_LINK_REGEX-5"></span>[`DEFAULT_LINK_REGEX`](https://reference.langchain.com/python/langchain-core/utils/html/DEFAULT_LINK_REGEX)：从 HTML 文本提取链接时使用的默认正则表达式。

## 函数 {#functions}

- <span id="member-find_all_links-0"></span>[`find_all_links`](https://reference.langchain.com/python/langchain-core/utils/html/find_all_links)：在已提供的 HTML 文本中查找并去重链接。
- <span id="member-extract_sub_links-1"></span>[`extract_sub_links`](https://reference.langchain.com/python/langchain-core/utils/html/extract_sub_links)：提取 HTML 中的链接并转换为绝对 URL，可按基础 URL 和前缀过滤。
