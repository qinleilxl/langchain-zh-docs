---
source: "https://reference.langchain.com/python/langchain-text-splitters/base"
title: "base"
kind: "module"
descriptionZh: "文本切分器的基础接口。"
status: "translated"
qualifiedName: "langchain_text_splitters.base"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

文本切分器的基础接口。

## 字段 {#attributes}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langchain-text-splitters/base/logger)：该模块使用的 Python 日志记录器。合并分段时，如果输出块超过配置的大小上限，切分器可通过它记录警告。
- <span id="member-TS-1"></span>[`TS`](https://reference.langchain.com/python/langchain-text-splitters/base/TS)：绑定到 `TextSplitter` 的类型变量，让基类的工厂方法能保留调用它的子类类型。

## 函数 {#functions}

- <span id="member-split_text_on_tokens-0"></span>[`split_text_on_tokens()`](https://reference.langchain.com/python/langchain-text-splitters/base/split_text_on_tokens)：使用分词器切分输入文本，返回文本块。

## 类 {#classes}

- <span id="member-TextSplitter-0"></span>[`TextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter)：将文本切分为多个文本块的接口。
- <span id="member-TokenTextSplitter-1"></span>[`TokenTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TokenTextSplitter)：使用模型的分词器按 token 切分文本。
- <span id="member-Tokenizer-3"></span>[`Tokenizer`](https://reference.langchain.com/python/langchain-text-splitters/base/Tokenizer)：存放分词器配置的数据类。

## 枚举 {#enums}

- <span id="member-Language-2"></span>[`Language`](https://reference.langchain.com/python/langchain-text-splitters/base/Language)：用于选择语言专用分隔规则的枚举。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py)
