---
title: "语言模型"
kind: "module"
descriptionZh: "LangChain Core 的语言模型和聊天模型基类、消息类型、测试用模拟模型，以及语言模型的输入输出类型。"
source: "https://reference.langchain.com/python/langchain-core/language-models"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

## 类 {#section-classes}

- [`BaseChatModel`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel)：聊天模型的基类。
- [`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的抽象基类。聊天模型以消息作为输入和输出，常见的消息类型有 `HumanMessage`、`AIMessage` 和 `SystemMessage`。
- [`BaseMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessageChunk)：可与其他同类片段拼接的消息片段。
- [`GenericFakeChatModel`](https://reference.langchain.com/python/langchain-core/language_models/fake_chat_models/GenericFakeChatModel)：用于测试聊天模型接口的通用模拟模型。它可用于同步和异步测试，并会触发 `on_llm_new_token`，方便测试收到新词元时的回调逻辑。
- [`ParrotFakeChatModel`](https://reference.langchain.com/python/langchain-core/language_models/fake_chat_models/ParrotFakeChatModel)：用于测试聊天模型接口的通用模拟模型，可用于同步和异步测试。
- [`BaseLanguageModel`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel)：语言模型接口的抽象基类。所有语言模型封装类都继承自 `BaseLanguageModel`。
- [`LangSmithParams`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams)：LangSmith 追踪所用的参数。

## 类型 {#section-types}

- [`LanguageModelInput`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelInput)：语言模型的输入类型。
- [`LanguageModelOutput`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelOutput)：语言模型的输出类型。

## 常量 {#section-constants}

- [`LanguageModelLike`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelLike)：语言模型的输入输出接口。
