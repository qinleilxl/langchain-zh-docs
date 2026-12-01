---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown"
title: "markdown"
kind: "module"
descriptionZh: "用于切分 Markdown 文本的模块。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

用于切分 Markdown 文本的模块。

## 枚举 {#enums}

- <span id="member-Language-0"></span>[`Language`](https://reference.langchain.com/python/langchain-text-splitters/base/Language)：用于选择语言专用分隔规则的枚举。

## 类 {#classes}

- <span id="member-RecursiveCharacterTextSplitter-1"></span>[`RecursiveCharacterTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter)：按不同分隔符递归切分文本。
- <span id="member-MarkdownTextSplitter-2"></span>[`MarkdownTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownTextSplitter)：尝试沿 Markdown 标题边界切分文本。
- <span id="member-MarkdownHeaderTextSplitter-3"></span>[`MarkdownHeaderTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter)：按指定标题切分 Markdown 文本。
- <span id="member-ExperimentalMarkdownSyntaxTextSplitter-6"></span>[`ExperimentalMarkdownSyntaxTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter)：用于处理 Markdown 语法的实验性文本切分器。

## 类型 {#types}

- <span id="member-LineType-4"></span>[`LineType`](https://reference.langchain.com/python/langchain-text-splitters/markdown/LineType)：用 `TypedDict` 表示带标题元数据的 Markdown 文本行。
- <span id="member-HeaderType-5"></span>[`HeaderType`](https://reference.langchain.com/python/langchain-text-splitters/markdown/HeaderType)：用 `TypedDict` 表示 Markdown 标题信息。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py)
