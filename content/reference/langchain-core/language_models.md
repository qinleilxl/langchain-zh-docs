---
source: https://reference.langchain.com/python/langchain-core/language_models
title: language_models
kind: module
descriptionZh: 聊天模型与传统文本补全模型的核心抽象。
qualifiedName: langchain_core.language_models
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/__init__.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

此模块定义了语言模型的核心抽象。LangChain 区分聊天模型和传统文本补全模型。

**聊天模型**接收消息序列并返回聊天消息，可区分用户、模型和系统指令等角色。聊天模型实现应继承 [`BaseChatModel`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel)。另见[聊天模型集成](https://docs.langchain.com/oss/python/integrations/chat)。

**传统文本补全模型**底层接收字符串并返回字符串。为了统一接口，LangChain 的封装也可接收消息，并在传给底层模型前将消息格式化为字符串。

## 常用接口 {#classes}

- [`BaseChatModel`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel)：聊天模型集成的抽象基类。
- [`ModelProfile`](https://reference.langchain.com/python/langchain-core/language_models/model_profile/ModelProfile)：描述聊天模型能力的可选字段集合。
- [`GenericFakeChatModel`](https://reference.langchain.com/python/langchain-core/language_models/fake_chat_models/GenericFakeChatModel)：用于测试聊天模型接口的通用模拟模型。

此页只列出常用接口。更多成员见[官方英文参考](https://reference.langchain.com/python/langchain-core/language_models)。

## 属性 {#properties}

- `LanguageModelLike`
- `ModelProfileRegistry`

## 其他函数 {#methods}

- [`import_attr()`](https://reference.langchain.com/python/langchain-core/language_models/import_attr)
- [`is_openai_data_block()`](https://reference.langchain.com/python/langchain-core/language_models/is_openai_data_block)
- [`get_tokenizer()`](https://reference.langchain.com/python/langchain-core/language_models/get_tokenizer)
