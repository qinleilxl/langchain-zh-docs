---
source: "https://reference.langchain.com/python/langchain-text-splitters/langchain_text_splitters"
title: "langchain_text_splitters"
kind: "module"
descriptionZh: "提供将文本切分为多个块的类。"
status: "translated"
qualifiedName: "langchain_text_splitters"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

提供将文本切分为多个块的类。

**注意：**

`MarkdownHeaderTextSplitter` 和 `HTMLHeaderTextSplitter` 不继承自 `TextSplitter`。

## 函数 {#functions}

- <span id="member-split_text_on_tokens-0"></span>[`split_text_on_tokens()`](https://reference.langchain.com/python/langchain-text-splitters/base/split_text_on_tokens)：使用分词器切分输入文本，返回文本块。

## 枚举 {#enums}

- <span id="member-Language-0"></span>[`Language`](https://reference.langchain.com/python/langchain-text-splitters/base/Language)：用于选择语言专用分隔规则的枚举。

## 类 {#classes}

- <span id="member-TextSplitter-1"></span>[`TextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter)：将文本切分为多个文本块的接口。
- <span id="member-Tokenizer-2"></span>[`Tokenizer`](https://reference.langchain.com/python/langchain-text-splitters/base/Tokenizer)：存放分词器配置的数据类。
- <span id="member-TokenTextSplitter-3"></span>[`TokenTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TokenTextSplitter)：使用模型的分词器按 token 切分文本。
- <span id="member-CharacterTextSplitter-4"></span>[`CharacterTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/character/CharacterTextSplitter)：使用指定分隔符切分文本。
- <span id="member-RecursiveCharacterTextSplitter-5"></span>[`RecursiveCharacterTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter)：按不同分隔符递归切分文本。
- <span id="member-HTMLHeaderTextSplitter-7"></span>[`HTMLHeaderTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter)：按指定的 HTML 标题将内容切分为带结构的文档。
- <span id="member-HTMLSectionSplitter-8"></span>[`HTMLSectionSplitter`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter)：按指定标签和字号切分 HTML 文件。
- <span id="member-HTMLSemanticPreservingSplitter-9"></span>[`HTMLSemanticPreservingSplitter`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSemanticPreservingSplitter)：切分 HTML，同时保留内容的语义结构。
- <span id="member-RecursiveJsonSplitter-10"></span>[`RecursiveJsonSplitter`](https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter)：将 JSON 数据切成较小的结构化片段，并保留层级关系。
- <span id="member-JSFrameworkTextSplitter-11"></span>[`JSFrameworkTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/jsx/JSFrameworkTextSplitter)：切分 React（JSX）、Vue 和 Svelte 代码。
- <span id="member-LatexTextSplitter-12"></span>[`LatexTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/latex/LatexTextSplitter)：尝试沿 LaTeX 的排版元素边界切分文本。
- <span id="member-ExperimentalMarkdownSyntaxTextSplitter-13"></span>[`ExperimentalMarkdownSyntaxTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter)：用于处理 Markdown 语法的实验性文本切分器。
- <span id="member-MarkdownHeaderTextSplitter-16"></span>[`MarkdownHeaderTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter)：按指定标题切分 Markdown 文本。
- <span id="member-MarkdownTextSplitter-17"></span>[`MarkdownTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownTextSplitter)：尝试沿 Markdown 标题边界切分文本。
- <span id="member-PythonCodeTextSplitter-18"></span>[`PythonCodeTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/python/PythonCodeTextSplitter)：尝试沿 Python 语法结构的边界切分文本。
- <span id="member-KonlpyTextSplitter-19"></span>[`KonlpyTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/konlpy/KonlpyTextSplitter)：使用 KoNLPy 进行文本切分。
- <span id="member-NLTKTextSplitter-20"></span>[`NLTKTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/nltk/NLTKTextSplitter)：使用 NLTK 切分文本。
- <span id="member-SentenceTransformersTokenTextSplitter-21"></span>[`SentenceTransformersTokenTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers/SentenceTransformersTokenTextSplitter)：使用句子模型的分词器按 token 切分文本。
- <span id="member-SpacyTextSplitter-22"></span>[`SpacyTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/spacy/SpacyTextSplitter)：使用 spaCy 切分文本。

## 类型 {#types}

- <span id="member-ElementType-6"></span>[`ElementType`](https://reference.langchain.com/python/langchain-text-splitters/html/ElementType)：用类型化字典（`TypedDict`）描述 HTML 元素。
- <span id="member-HeaderType-14"></span>[`HeaderType`](https://reference.langchain.com/python/langchain-text-splitters/markdown/HeaderType)：用 `TypedDict` 表示 Markdown 标题信息。
- <span id="member-LineType-15"></span>[`LineType`](https://reference.langchain.com/python/langchain-text-splitters/markdown/LineType)：用 `TypedDict` 表示带标题元数据的 Markdown 文本行。

## 模块 {#modules}

- <span id="member-jsx-0"></span>[`jsx`](https://reference.langchain.com/python/langchain-text-splitters/jsx)：用于切分 JavaScript 框架代码的模块。
- <span id="member-base-1"></span>[`base`](https://reference.langchain.com/python/langchain-text-splitters/base)：文本切分器的基础接口。
- <span id="member-latex-2"></span>[`latex`](https://reference.langchain.com/python/langchain-text-splitters/latex)：用于切分 LaTeX 文本的模块。
- <span id="member-character-3"></span>[`character`](https://reference.langchain.com/python/langchain-text-splitters/character)：按字符和分隔符切分文本的模块。
- <span id="member-konlpy-4"></span>[`konlpy`](https://reference.langchain.com/python/langchain-text-splitters/konlpy)：使用 KoNLPy 切分文本的模块。
- <span id="member-html-5"></span>[`html`](https://reference.langchain.com/python/langchain-text-splitters/html)：按标题、区段或语义结构切分 HTML 的模块。
- <span id="member-python-6"></span>[`python`](https://reference.langchain.com/python/langchain-text-splitters/python)：用于切分 Python 源代码的模块。
- <span id="member-spacy-7"></span>[`spacy`](https://reference.langchain.com/python/langchain-text-splitters/spacy)：使用 spaCy 切分文本的模块。
- <span id="member-sentence_transformers-8"></span>[`sentence_transformers`](https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers)：使用 Sentence Transformers 模型的分词器切分文本的模块。
- <span id="member-json-9"></span>[`json`](https://reference.langchain.com/python/langchain-text-splitters/json)：用于递归切分 JSON 数据的模块。
- <span id="member-markdown-10"></span>[`markdown`](https://reference.langchain.com/python/langchain-text-splitters/markdown)：用于切分 Markdown 文本的模块。
- <span id="member-nltk-11"></span>[`nltk`](https://reference.langchain.com/python/langchain-text-splitters/nltk)：使用 NLTK 切分文本的模块。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/__init__.py)
