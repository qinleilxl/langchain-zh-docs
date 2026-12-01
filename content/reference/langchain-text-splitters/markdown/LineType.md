---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/LineType"
title: "LineType"
kind: "type"
descriptionZh: "用 TypedDict 表示带标题元数据的 Markdown 文本行。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.LineType"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L283"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

用 `TypedDict` 表示带标题元数据的 Markdown 文本行。

## 签名 {#signature}

~~~python
class LineType(TypedDict):
    metadata: dict[str, str]
    content: str
~~~

## 继承 {#extends}

- `TypedDict`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

这是 `TypedDict`，可通过同名关键字填充下列字段，运行时得到的是普通字典。

## 字段 {#properties}

- <span id="member-metadata-0"></span>[`metadata`](https://reference.langchain.com/python/langchain-text-splitters/markdown/LineType/metadata)：与文本对应的标题元数据，键和值均为字符串。
- <span id="member-content-1"></span>[`content`](https://reference.langchain.com/python/langchain-text-splitters/markdown/LineType/content)：当前 Markdown 文本行或聚合后的文本内容。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L283)
