---
source: "https://reference.langchain.com/python/langchain-text-splitters"
title: "langchain-text-splitters"
kind: "package"
descriptionZh: "用于将不同格式的文本、代码和文档切分为较小的文本块。"
status: "translated"
qualifiedName: "langchain_text_splitters"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

## 包说明 {#section-description}

### LangChain Text Splitters {#️-langchain-text-splitters}

如需 JavaScript 或 TypeScript 版本，请参阅 [LangChain.js](https://github.com/langchain-ai/langchainjs)。

### 快速安装 {#quick-install}

~~~bash
uv add langchain-text-splitters
~~~

### 用途 {#-what-is-this}

LangChain Text Splitters 提供适用于多种文本格式的工具，可将文档切分为较小的文本块。

### 文档 {#-documentation}

下方列出了本包的 API。也可以查看[文本切分器集成指南](https://docs.langchain.com/oss/python/integrations/splitters)。

### 发布和版本管理 {#-releases--versioning}

请参阅[发布政策](https://docs.langchain.com/oss/python/release-policy)和[版本管理政策](https://docs.langchain.com/oss/python/versioning)。

建议固定到具体版本，以免发布新测试时 CI 意外失败。同时建议定期升级，以便使用最新测试。在不固定版本的情况下，你始终使用最新的测试，但新增的测试可能导致尚未适配的集成无法通过 CI。

### 参与贡献 {#-contributing}

这是一个持续发展的开源项目，欢迎贡献新功能、改进基础设施或完善文档。详情请参阅[贡献指南](https://docs.langchain.com/oss/python/contributing/overview)。

### 资源 {#resources}

- [LangChain Academy](https://academy.langchain.com/)：由 LangChain 团队制作的免费课程，涵盖 LangChain 库及相关产品。
- [行为准则](https://github.com/langchain-ai/langchain/?tab=coc-ov-file)：社区指南和规范。


## 类 {#section-classes}

- [`JSFrameworkTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/jsx/JSFrameworkTextSplitter)：切分 React（JSX）、Vue 和 Svelte 代码。
- [`TextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter)：将文本切分为多个文本块的接口。
- [`TokenTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TokenTextSplitter)：使用模型的分词器按 token 切分文本。
- [`Language`](https://reference.langchain.com/python/langchain-text-splitters/base/Language)：用于选择语言专用分隔规则的枚举。
- [`Tokenizer`](https://reference.langchain.com/python/langchain-text-splitters/base/Tokenizer)：存放分词器配置的数据类。
- [`LatexTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/latex/LatexTextSplitter)：尝试沿 LaTeX 的排版元素边界切分文本。
- [`CharacterTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/character/CharacterTextSplitter)：使用指定分隔符切分文本。
- [`RecursiveCharacterTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter)：按不同分隔符递归切分文本。
- [`KonlpyTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/konlpy/KonlpyTextSplitter)：使用 KoNLPy 进行文本切分。
- [`ElementType`](https://reference.langchain.com/python/langchain-text-splitters/html/ElementType)：用类型化字典（`TypedDict`）描述 HTML 元素。
- [`HTMLHeaderTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter)：按指定的 HTML 标题将内容切分为带结构的文档。
- [`HTMLSectionSplitter`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter)：按指定标签和字号切分 HTML 文件。
- [`HTMLSemanticPreservingSplitter`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSemanticPreservingSplitter)：切分 HTML，同时保留内容的语义结构。
- [`PythonCodeTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/python/PythonCodeTextSplitter)：尝试沿 Python 语法结构的边界切分文本。
- [`SpacyTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/spacy/SpacyTextSplitter)：使用 spaCy 切分文本。
- [`SentenceTransformersTokenTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers/SentenceTransformersTokenTextSplitter)：使用句子模型的分词器按 token 切分文本。
- [`RecursiveJsonSplitter`](https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter)：将 JSON 数据切成较小的结构化片段，并保留层级关系。
- [`MarkdownTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownTextSplitter)：尝试沿 Markdown 标题边界切分文本。
- [`MarkdownHeaderTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter)：按指定标题切分 Markdown 文本。
- [`LineType`](https://reference.langchain.com/python/langchain-text-splitters/markdown/LineType)：用 `TypedDict` 表示带标题元数据的 Markdown 文本行。
- [`HeaderType`](https://reference.langchain.com/python/langchain-text-splitters/markdown/HeaderType)：用 `TypedDict` 表示 Markdown 标题信息。
- [`ExperimentalMarkdownSyntaxTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter)：用于处理 Markdown 语法的实验性文本切分器。
- [`NLTKTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/nltk/NLTKTextSplitter)：使用 NLTK 切分文本。

## 函数 {#section-functions}

- [`split_text_on_tokens()`](https://reference.langchain.com/python/langchain-text-splitters/base/split_text_on_tokens)：使用分词器切分输入文本，返回文本块。

## 模块 {#section-modules}

- [`langchain_text_splitters`](https://reference.langchain.com/python/langchain-text-splitters/langchain_text_splitters)：提供将文本切分为多个块的类。
- [`jsx`](https://reference.langchain.com/python/langchain-text-splitters/jsx)：用于切分 JavaScript 框架代码的模块。
- [`base`](https://reference.langchain.com/python/langchain-text-splitters/base)：文本切分器的基础接口。
- [`latex`](https://reference.langchain.com/python/langchain-text-splitters/latex)：用于切分 LaTeX 文本的模块。
- [`character`](https://reference.langchain.com/python/langchain-text-splitters/character)：按字符和分隔符切分文本的模块。
- [`konlpy`](https://reference.langchain.com/python/langchain-text-splitters/konlpy)：使用 KoNLPy 切分文本的模块。
- [`html`](https://reference.langchain.com/python/langchain-text-splitters/html)：按标题、区段或语义结构切分 HTML 的模块。
- [`python`](https://reference.langchain.com/python/langchain-text-splitters/python)：用于切分 Python 源代码的模块。
- [`spacy`](https://reference.langchain.com/python/langchain-text-splitters/spacy)：使用 spaCy 切分文本的模块。
- [`sentence_transformers`](https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers)：使用 Sentence Transformers 模型的分词器切分文本的模块。
- [`json`](https://reference.langchain.com/python/langchain-text-splitters/json)：用于递归切分 JSON 数据的模块。
- [`markdown`](https://reference.langchain.com/python/langchain-text-splitters/markdown)：用于切分 Markdown 文本的模块。
- [`nltk`](https://reference.langchain.com/python/langchain-text-splitters/nltk)：使用 NLTK 切分文本的模块。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/__init__.py)
