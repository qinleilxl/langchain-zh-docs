---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/html/find_all_links"
title: "find_all_links"
qualifiedName: "langchain_core.utils.html.find_all_links"
descriptionZh: "在已提供的 HTML 文本中查找并去重链接。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/html.py#L46"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在已提供的 HTML 文本中查找并去重链接。

使用正则匹配链接；不会构建 HTML DOM。默认省略部分资源链接、特殊前缀和锚点片段。

## 签名 {#signature}

~~~python
find_all_links(
    raw_html: str, *, pattern: str | re.Pattern[str] | None = None
) -> list[str]
~~~

## 参数 {#parameters}

- <span id="raw_html"></span>`raw_html`（`str`）：待检索的 HTML 文本。
- <span id="pattern"></span>`pattern`（`str | re.Pattern[str] | None`）：字符串或已编译的正则表达式。默认为 `None`，此时使用 [`DEFAULT_LINK_REGEX`](https://reference.langchain.com/python/langchain-core/utils/html/DEFAULT_LINK_REGEX)。

## 返回值 {#returns}

`list[str]`：匹配到的链接，已去重，顺序不固定。自定义表达式宜使用一个捕获组来取得链接内容。
