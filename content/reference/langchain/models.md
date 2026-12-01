---
source: https://reference.langchain.com/python/langchain/models
title: 模型
kind: module
descriptionZh: 查阅聊天模型的基类和跨提供商的统一初始化接口。
sourceDate: 2026-11-14
status: translated
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

<!-- reference-category -->

本页提供**聊天模型的 API 参考**。概念、教程和用法示例请参阅[模型指南](/docs/models/)。

## 类 {#section-classes}

- [`BaseChatModel`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel)：聊天模型的基类。

## 函数 {#section-functions}

- [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)：通过统一接口初始化任一受支持提供商的聊天模型。既可以预先指定模型，获得可直接使用的实例，也可以通过 `config` 在运行时设置模型名等参数。
