---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/outputs/generation"
title: "generation"
qualifiedName: "langchain_core.outputs.generation"
descriptionZh: "文本生成模型的输出结构。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/generation.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

文本生成模型的输出结构。

此模块定义文本生成结果 [`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)，以及用于拼接文本和生成元数据的 [`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)。

## 函数 {#functions}

- <span id="member-merge_dicts-0"></span>[`merge_dicts`](https://reference.langchain.com/python/langchain-core/utils/_merge/merge_dicts)：合并多个字典。如果同一键在左侧的值为 `None`，则使用右侧的值。

## 类 {#classes}

- <span id="member-Serializable-0"></span>[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)：用于将对象序列化为 JSON 的基类，通过 `is_lc_serializable()`、`get_lc_namespace()` 和 `lc_secrets` 等声明控制序列化。
- <span id="member-Generation-1"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：文本生成模型的一条输出。
- <span id="member-GenerationChunk-2"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)：文本生成结果的可拼接分块。
