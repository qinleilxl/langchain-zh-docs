---
source: https://reference.langchain.com/python/langchain-core/runnables/history
title: history
kind: module
descriptionZh: 为另一个 `Runnable` 管理聊天消息历史的可运行组件。
qualifiedName: langchain_core.runnables.history
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/history.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为另一个 `Runnable` 管理聊天消息历史的可运行组件。

## 属性 {#properties}

- <span id="member-Output-0"></span>[`Output`](https://reference.langchain.com/python/langchain-core/runnables/utils/Output)
- <span id="member-LanguageModelLike-1"></span>[`LanguageModelLike`](https://reference.langchain.com/python/langchain-core/language_models/base/LanguageModelLike)
- <span id="member-Run-2"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)
- <span id="member-GetSessionHistoryCallable-3"></span>[`GetSessionHistoryCallable`](https://reference.langchain.com/python/langchain-core/runnables/history/GetSessionHistoryCallable)

## 函数 {#functions}

- <span id="member-warn_deprecated-0"></span>[`warn_deprecated`](https://reference.langchain.com/python/langchain-core/_api/deprecation/warn_deprecated)
- <span id="member-load-1"></span>[`load`](https://reference.langchain.com/python/langchain-core/load/load/load)
- <span id="member-get_unique_config_specs-2"></span>[`get_unique_config_specs`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_unique_config_specs)
- <span id="member-create_model_v2-3"></span>[`create_model_v2`](https://reference.langchain.com/python/langchain-core/utils/pydantic/create_model_v2)

## 类 {#classes}

- <span id="member-AIMessage-0"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)
- <span id="member-BaseMessage-1"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)
- <span id="member-HumanMessage-2"></span>[`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)
- <span id="member-Runnable-3"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)
- <span id="member-RunnableBindingBase-4"></span>[`RunnableBindingBase`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase)
- <span id="member-RunnableLambda-5"></span>[`RunnableLambda`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda)
- <span id="member-RunnablePassthrough-6"></span>[`RunnablePassthrough`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough)
- <span id="member-ConfigurableFieldSpec-7"></span>[`ConfigurableFieldSpec`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec)
- <span id="member-RunnableConfig-8"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)
- <span id="member-RunnableWithMessageHistory-9"></span>[`RunnableWithMessageHistory`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory)

## 成员 {#members}

- <span id="member-BaseChatMessageHistory-10"></span>[`BaseChatMessageHistory`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory)

## 类型别名 {#type-aliases}

- <span id="member-MessagesOrDictWithMessages-0"></span>[`MessagesOrDictWithMessages`](https://reference.langchain.com/python/langchain-core/runnables/history/MessagesOrDictWithMessages)
