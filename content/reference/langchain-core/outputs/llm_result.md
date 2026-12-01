---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/outputs/llm_result"
title: "llm_result"
qualifiedName: "langchain_core.outputs.llm_result"
descriptionZh: "语言模型调用的通用结果容器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/llm_result.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

语言模型调用的通用结果容器。

此模块定义 [`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)。它按输入提示分组保存候选结果，并可附带提供商输出和运行信息。

## 类 {#classes}

- <span id="member-ChatGeneration-0"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：聊天模型的一条生成结果。
- <span id="member-ChatGenerationChunk-1"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)：聊天模型生成结果的可拼接分块。
- <span id="member-Generation-2"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：文本生成模型的一条输出。
- <span id="member-GenerationChunk-3"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)：文本生成结果的可拼接分块。
- <span id="member-RunInfo-4"></span>[`RunInfo`](https://reference.langchain.com/python/langchain-core/outputs/run_info/RunInfo)：保存链或模型单次运行的元数据。
- <span id="member-LLMResult-5"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)：保存一次语言模型调用结果的容器。
