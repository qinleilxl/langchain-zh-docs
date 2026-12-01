---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/outputs/chat_result/ChatResult"
title: "ChatResult"
qualifiedName: "langchain_core.outputs.chat_result.ChatResult"
descriptionZh: "使用单个提示调用聊天模型时的结果容器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/chat_result.py#L10"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

使用单个提示调用聊天模型时的结果容器。

部分聊天模型实现会在内部返回此对象，随后将其转成更通用的 [`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)，并将选出的结果作为 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 返回。同一个输入提示可以有多个候选答案。

通过 Runnable 接口调用聊天模型时，通常读取 `AIMessage`；通过回调读取完整结果时，使用 `LLMResult`。

## 签名 {#signature}

~~~python
ChatResult(
    *,
    generations: list[ChatGeneration],
    llm_output: dict[str, Any] | None = None,
) -> None
~~~

## 基类 {#extends}

`pydantic.BaseModel`

## 字段 {#properties}

- <span id="member-generations-0"></span>[`generations`](https://reference.langchain.com/python/langchain-core/outputs/chat_result/ChatResult/generations)：聊天模型返回的候选结果列表。
- <span id="member-llm_output-1"></span>[`llm_output`](https://reference.langchain.com/python/langchain-core/outputs/chat_result/ChatResult/llm_output)：模型提供商返回的额外信息。
