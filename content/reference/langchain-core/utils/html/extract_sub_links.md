---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/html/extract_sub_links"
title: "extract_sub_links"
qualifiedName: "langchain_core.utils.html.extract_sub_links"
descriptionZh: "提取 HTML 中的链接并转换为绝对 URL，可按基础 URL 和前缀过滤。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/html.py#L62"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

提取 HTML 中的链接并转换为绝对 URL，可按基础 URL 和前缀过滤。

通过 [`find_all_links`](https://reference.langchain.com/python/langchain-core/utils/html/find_all_links) 找链接，再用页面地址解析相对链接和省略协议的链接。过滤比较主机部分与 URL 字符串前缀，只用于筛选候选链接，不要把它当成网络访问的安全校验。该函数不下载页面，也不访问结果中的链接。

## 签名 {#signature}

~~~python
extract_sub_links(
    raw_html: str,
    url: str,
    *,
    base_url: str | None = None,
    pattern: str | re.Pattern[str] | None = None,
    prevent_outside: bool = True,
    exclude_prefixes: Sequence[str] = (),
    continue_on_failure: bool = False,
) -> list[str]
~~~

## 参数 {#parameters}

- <span id="raw_html"></span>`raw_html`（`str`）：待处理的 HTML 文本。
- <span id="url"></span>`url`（`str`）：这段 HTML 所在页面的 URL，用于补全链接。
- <span id="base_url"></span>`base_url`（`str | None`）：启用范围过滤时使用的基础 URL。默认值为 `None`，此时使用页面 URL。
- <span id="pattern"></span>`pattern`（`str | re.Pattern[str] | None`）：用于提取链接的正则表达式。默认为 `None`，使用内置表达式。
- <span id="prevent_outside"></span>`prevent_outside`（`bool`）：默认值 `True`；过滤掉主机不同或 URL 不以指定的基础 URL 开头的链接。
- <span id="exclude_prefixes"></span>`exclude_prefixes`（`Sequence[str]`）：排除以任一指定前缀开头的绝对 URL。默认值为空元组。
- <span id="continue_on_failure"></span>`continue_on_failure`（`bool`）：解析单条链接失败时是否记录警告并继续。默认为 `False`，即传播异常。

## 返回值 {#returns}

`list[str]`：去重后的绝对 URL，不保证页面中的原始顺序。
