---
title: "@langchain/textsplitters"
kind: "package"
source: "https://reference.langchain.com/javascript/langchain-textsplitters"
descriptionZh: "适用于检索增强生成等工作流的多种文本切分器。"
status: "translated"
qualifiedName: "@langchain/textsplitters"
version: "1.0.2"
sourceDate: "2026-11-15"
codeSource: "https://github.com/langchain-ai/langchainjs/blob/c8d12783ecc31a0816f3a47da1040fbd3c08fdbc/libs/langchain-textsplitters/README.md"
licenseSource: "https://github.com/langchain-ai/langchainjs/blob/c8d12783ecc31a0816f3a47da1040fbd3c08fdbc/libs/langchain-textsplitters/LICENSE"
---

## 概览 {#section-description}

<span id="️-langchaintextsplitters"></span>

这个包包含 LangChain.js 的多种文本切分器实现，最常用于检索增强生成（RAG）流程。

## 安装 {#installation}

```bash
npm install @langchain/textsplitters @langchain/core
```

## 开发 {#development}

如果要开发 `@langchain/textsplitters` 本身，可按以下步骤操作。

### 安装依赖 {#install-dependencies}

```bash
pnpm install
```

### 构建包 {#build-the-package}

```bash
pnpm build
```

也可以在仓库根目录构建：

```bash
pnpm build --filter @langchain/textsplitters
```

### 运行测试 {#run-tests}

将测试文件放在 `src/tests/` 目录。单元测试文件以 `.test.ts` 结尾，集成测试文件以 `.int.test.ts` 结尾。

```bash
$ pnpm test
$ pnpm test:int
```

### 检查和格式化代码 {#lint--format}

运行静态检查和格式化工具，使代码符合项目规范：

```bash
pnpm lint && pnpm format
```

### 添加新入口 {#adding-new-entrypoints}

要公开导出一个新文件，可以在 `src/index.ts` 中导入并重新导出该文件，也可以在 `package.json` 的 `exports` 字段中添加对应条目，再运行 `pnpm build` 生成新入口。

> 以下目录保留官方 API 名称。已收录的中文条目会打开站内页面，其余条目会打开官方英文参考。

## 类 {#section-classes}

- [`CharacterTextSplitter`](https://reference.langchain.com/javascript/langchain-textsplitters/CharacterTextSplitter)
- [`LatexTextSplitter`](https://reference.langchain.com/javascript/langchain-textsplitters/LatexTextSplitter)
- [`MarkdownTextSplitter`](https://reference.langchain.com/javascript/langchain-textsplitters/MarkdownTextSplitter)
- [`RecursiveCharacterTextSplitter`](https://reference.langchain.com/javascript/langchain-textsplitters/RecursiveCharacterTextSplitter)
- [`TextSplitter`](https://reference.langchain.com/javascript/langchain-textsplitters/TextSplitter)
- [`TokenTextSplitter`](https://reference.langchain.com/javascript/langchain-textsplitters/TokenTextSplitter)

## 接口 {#section-interfaces}

- [`CharacterTextSplitterParams`](https://reference.langchain.com/javascript/langchain-textsplitters/CharacterTextSplitterParams)
- [`RecursiveCharacterTextSplitterParams`](https://reference.langchain.com/javascript/langchain-textsplitters/RecursiveCharacterTextSplitterParams)
- [`TextSplitterParams`](https://reference.langchain.com/javascript/langchain-textsplitters/TextSplitterParams)
- [`TokenTextSplitterParams`](https://reference.langchain.com/javascript/langchain-textsplitters/TokenTextSplitterParams)

## 类型别名 {#section-types}

- [`LatexTextSplitterParams`](https://reference.langchain.com/javascript/langchain-textsplitters/LatexTextSplitterParams)
- [`MarkdownTextSplitterParams`](https://reference.langchain.com/javascript/langchain-textsplitters/MarkdownTextSplitterParams)
- [`SupportedTextSplitterLanguage`](https://reference.langchain.com/javascript/langchain-textsplitters/SupportedTextSplitterLanguage)
- [`TextSplitterChunkHeaderOptions`](https://reference.langchain.com/javascript/langchain-textsplitters/TextSplitterChunkHeaderOptions)
