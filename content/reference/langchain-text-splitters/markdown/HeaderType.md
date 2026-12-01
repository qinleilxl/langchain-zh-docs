---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/HeaderType"
title: "HeaderType"
kind: "type"
descriptionZh: "用 TypedDict 表示 Markdown 标题信息。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.HeaderType"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L290"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

用 `TypedDict` 表示 Markdown 标题信息。

## 签名 {#signature}

~~~python
class HeaderType(TypedDict):
    level: int
    name: str
    data: str
~~~

## 继承 {#extends}

- `TypedDict`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

这是 `TypedDict`，可通过同名关键字填充下列字段，运行时得到的是普通字典。

## 字段 {#properties}

- <span id="member-level-0"></span>[`level`](https://reference.langchain.com/python/langchain-text-splitters/markdown/HeaderType/level)：Markdown 标题的层级，以整数表示。
- <span id="member-name-1"></span>[`name`](https://reference.langchain.com/python/langchain-text-splitters/markdown/HeaderType/name)：存储这一层 Markdown 标题时使用的元数据键。
- <span id="member-data-2"></span>[`data`](https://reference.langchain.com/python/langchain-text-splitters/markdown/HeaderType/data)：从 Markdown 标题行提取的标题文本，用作标题元数据的值。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L290)
