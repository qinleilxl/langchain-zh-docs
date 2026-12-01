---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult/generations"
title: "generations"
qualifiedName: "langchain_core.outputs.llm_result.LLMResult.generations"
descriptionZh: "按输入提示分组的生成结果。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/llm_result.py#L23"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按输入提示分组的生成结果。

外层列表的每一项对应一个输入提示；内层列表包含该提示的多个候选结果。

- 文本生成模型通常返回 `list[list[Generation]]`。
- 聊天模型通常返回 `list[list[ChatGeneration]]`。[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration) 继承自 [`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)，并提供结构化聊天消息字段。
- 类型声明也支持 [`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk) 和 [`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)。

## 签名 {#signature}

~~~python
generations: list[
    list[Generation | ChatGeneration | GenerationChunk | ChatGenerationChunk]
]
~~~
