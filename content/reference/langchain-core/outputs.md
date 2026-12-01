---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/outputs"
title: "outputs"
qualifiedName: "langchain_core.outputs"
descriptionZh: "语言模型和聊天模型的输出类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

语言模型和聊天模型的输出类型。

此包定义了表示语言模型和聊天模型输出的类型。最外层的结果容器是 [`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)，聊天模型和文本生成模型都会使用它。它包含生成结果，也可以附带模型提供商返回的额外信息。

使用 `invoke()`、`batch()` 等标准 Runnable 方法时：

- 聊天模型的单项结果为 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 对象。
- 文本生成模型的单项结果为普通字符串。

如需访问原始输出，可以监听 `on_chat_model_end` 或 `on_llm_end` 回调。回调会收到 `LLMResult` 对象，其中包含生成结果和提供商附带的信息。如果所需信息在 `AIMessage` 上已经可用，建议直接读取该消息的字段。

## 函数 {#functions}

- <span id="member-import_attr-0"></span>[`import_attr`](https://reference.langchain.com/python/langchain-core/_import_utils/import_attr)：从包内的指定模块导入属性。供 `__init__.py` 中自定义的 `__getattr__` 按需导入包导出的属性，避免循环导入和不必要的加载。

## 类 {#classes}

- <span id="member-ChatGeneration-0"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：聊天模型的一条生成结果。
- <span id="member-ChatGenerationChunk-1"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)：聊天模型生成结果的可拼接分块。
- <span id="member-ChatResult-2"></span>[`ChatResult`](https://reference.langchain.com/python/langchain-core/outputs/chat_result/ChatResult)：使用单个提示调用聊天模型时的结果容器。
- <span id="member-Generation-3"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：文本生成模型的一条输出。
- <span id="member-GenerationChunk-4"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)：文本生成结果的可拼接分块。
- <span id="member-LLMResult-5"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)：保存一次语言模型调用结果的容器。
- <span id="member-RunInfo-6"></span>[`RunInfo`](https://reference.langchain.com/python/langchain-core/outputs/run_info/RunInfo)：保存链或模型单次运行的元数据。

## 子模块 {#modules}

- <span id="member-generation-0"></span>[`generation`](https://reference.langchain.com/python/langchain-core/outputs/generation)：文本生成模型的输出结构。
- <span id="member-chat_generation-1"></span>[`chat_generation`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation)：聊天模型生成结果的类型。
- <span id="member-chat_result-2"></span>[`chat_result`](https://reference.langchain.com/python/langchain-core/outputs/chat_result)：单次聊天模型调用的结果结构。
- <span id="member-llm_result-3"></span>[`llm_result`](https://reference.langchain.com/python/langchain-core/outputs/llm_result)：语言模型调用的通用结果容器。
- <span id="member-run_info-4"></span>[`run_info`](https://reference.langchain.com/python/langchain-core/outputs/run_info)：单次运行的元数据类型。
