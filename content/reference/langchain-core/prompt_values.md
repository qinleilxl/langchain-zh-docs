---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/prompt_values"
title: "prompt_values"
qualifiedName: "langchain_core.prompt_values"
descriptionZh: "用于语言模型输入的提示值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于语言模型输入的提示值。

提示值表示语言模型的输入内容，可以是文本、图像或聊天消息。[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue) 定义了共同的转换接口：按需得到纯文本生成模型需要的字符串，或聊天模型需要的消息列表。

## 字段 {#properties}

- <span id="member-AnyMessage-0"></span>[`AnyMessage`](https://reference.langchain.com/python/langchain-core/messages/utils/AnyMessage)：表示任意已定义的消息或消息分块类型。

## 函数 {#functions}

- <span id="member-get_buffer_string-0"></span>[`get_buffer_string`](https://reference.langchain.com/python/langchain-core/messages/utils/get_buffer_string)：将一组消息逐条转成字符串并拼接。

## 类 {#classes}

- <span id="member-Serializable-0"></span>[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)：用于将对象序列化为 JSON 的基类，通过 `is_lc_serializable()`、`get_lc_namespace()` 和 `lc_secrets` 等声明控制序列化。
- <span id="member-BaseMessage-1"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的抽象基类。聊天模型以消息为输入和输出，例如 `HumanMessage`、`AIMessage` 和 `SystemMessage`。
- <span id="member-HumanMessage-2"></span>[`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)：由用户传给模型的消息。
- <span id="member-PromptValue-3"></span>[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)：语言模型输入的抽象基类。
- <span id="member-StringPromptValue-4"></span>[`StringPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue)：由纯文本构成的提示值。
- <span id="member-ChatPromptValue-5"></span>[`ChatPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue)：由聊天消息构成的提示值。
- <span id="member-ImageURL-6"></span>[`ImageURL`](https://reference.langchain.com/python/langchain-core/prompt_values/ImageURL)：多模态模型使用的 OpenAI 格式图像 URL。
- <span id="member-ImagePromptValue-7"></span>[`ImagePromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/ImagePromptValue)：用图像 URL 表示的提示值。
- <span id="member-ChatPromptValueConcrete-8"></span>[`ChatPromptValueConcrete`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValueConcrete)：显式枚举受支持消息类型的聊天提示值。
