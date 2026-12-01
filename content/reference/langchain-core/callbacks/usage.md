---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/callbacks/usage"
title: "usage"
qualifiedName: "langchain_core.callbacks.usage"
descriptionZh: "跟踪 `AIMessage.usage_metadata` 的回调处理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/usage.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

跟踪 `AIMessage.usage_metadata` 的回调处理器。

## 函数 {#functions}

- <span id="member-add_usage-0"></span>[`add_usage()`](https://reference.langchain.com/python/langchain-core/messages/ai/add_usage)：递归地将两个 `UsageMetadata` 对象对应的值相加。
- <span id="member-register_configure_hook-1"></span>[`register_configure_hook()`](https://reference.langchain.com/python/langchain-core/tracers/context/register_configure_hook)
- <span id="member-get_usage_metadata_callback-2"></span>[`get_usage_metadata_callback()`](https://reference.langchain.com/python/langchain-core/callbacks/usage/get_usage_metadata_callback)：获取用于跟踪用量元数据的回调。

## 类 {#classes}

- <span id="member-BaseCallbackHandler-0"></span>[`BaseCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler)：回调处理器的基类。
- <span id="member-AIMessage-1"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：聊天模型对提示的响应。
- <span id="member-UsageMetadata-2"></span>[`UsageMetadata`](https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata)：跨模型一致的消息用量元数据。
- <span id="member-ChatGeneration-3"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)
- <span id="member-LLMResult-4"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)
- <span id="member-UsageMetadataCallbackHandler-5"></span>[`UsageMetadataCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/usage/UsageMetadataCallbackHandler)：跟踪 `AIMessage.usage_metadata` 的回调处理器。
