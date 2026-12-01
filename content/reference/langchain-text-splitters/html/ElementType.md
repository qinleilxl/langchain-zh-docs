---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/ElementType"
title: "ElementType"
kind: "type"
descriptionZh: "用类型化字典（TypedDict）描述 HTML 元素。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.ElementType"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L31"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

用类型化字典（`TypedDict`）描述 HTML 元素。

## 签名 {#signature}

~~~python
class ElementType(TypedDict):
    url: str
    xpath: str
    content: str
    metadata: dict[str, str]
~~~

## 继承 {#extends}

- `TypedDict`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

这是 `TypedDict`，可通过同名关键字填充下列字段，运行时得到的是普通字典。

## 字段 {#properties}

- <span id="member-url-0"></span>[`url`](https://reference.langchain.com/python/langchain-text-splitters/html/ElementType/url)：表示 HTML 元素来源的 URL 字符串。
- <span id="member-xpath-1"></span>[`xpath`](https://reference.langchain.com/python/langchain-text-splitters/html/ElementType/xpath)：用 XPath 字符串表示 HTML 元素的位置。
- <span id="member-content-2"></span>[`content`](https://reference.langchain.com/python/langchain-text-splitters/html/ElementType/content)：以字符串保存 HTML 元素的内容。
- <span id="member-metadata-3"></span>[`metadata`](https://reference.langchain.com/python/langchain-text-splitters/html/ElementType/metadata)：保存 HTML 元素的元数据，键和值均为字符串。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L31)
