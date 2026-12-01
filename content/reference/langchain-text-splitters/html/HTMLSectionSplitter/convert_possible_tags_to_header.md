---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/convert_possible_tags_to_header"
title: "convert_possible_tags_to_header"
kind: "method"
descriptionZh: "使用 XSLT 将特定 HTML 标签转换为标题。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLSectionSplitter.convert_possible_tags_to_header"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L516"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

使用 XSLT 将特定 HTML 标签转换为标题。

该方法通过 XSLT 转换将指定标签改为标题，便于后续解析。此版本从实例的 `xslt_path` 读取样式表；构造时该路径指向包内的默认文件。

## 签名 {#signature}

~~~python
def convert_possible_tags_to_header(self, html_content: str) -> str: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="html_content"></span>`html_content` | `str` | 是 | 待转换的 HTML 内容。 |

## 返回值 {#returns}

`str`

转换后的 HTML 字符串。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L516)
