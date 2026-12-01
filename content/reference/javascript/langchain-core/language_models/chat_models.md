---
title: language_models/chat_models
kind: module
source: https://reference.langchain.com/javascript/langchain-core/language_models/chat_models
descriptionZh: "以消息作为输入输出的聊天模型基类，以及工具绑定、序列化和追踪配置。"
status: translated
qualifiedName: "@langchain/core/language_models/chat_models"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/chat_models.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

`BaseChatModel` 扩展 `BaseLanguageModel`。用 `invoke()` 对一组消息获取模型回复，用 `generate()` 处理多组消息。提供商实现可以根据支持情况绑定工具、返回结构化结果或流式传输响应。

`disableStreaming` 为 `true` 时，`stream()` 改用 `invoke()`。`outputVersion: "v1"` 会让输出消息的 `content` 使用标准内容块格式；默认的 `"v0"` 保留提供商格式。

## 导入 {#signature}

```typescript
import { BaseChatModel, SimpleChatModel } from "@langchain/core/language_models/chat_models";
```

## 类 {#classes}

### [`BaseChatModel`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel) {#member-BaseChatModel-0}

聊天模型的基类，用输入消息生成回复，并提供聊天模型的通用调用流程。

### [`SimpleChatModel`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/SimpleChatModel) {#member-SimpleChatModel-1}

适合实现简单聊天模型的抽象基类。只需实现返回文本的 `_call()`，由基类的 `_generate()` 转为聊天结果。

## 类型别名 {#type-aliases}

### [`BaseChatModelCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModelCallOptions) {#member-BaseChatModelCallOptions-0}

单次聊天模型调用选项，包括工具选择及消息输出版本。

### [`BaseChatModelParams`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModelParams) {#member-BaseChatModelParams-1}

聊天模型的初始化参数，支持停用流式传输以及配置消息输出版本。

### [`BindToolsInput`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BindToolsInput) {#member-BindToolsInput-2}

可绑定到模型的工具定义，支持 LangChain 工具、可运行工具及提供商自己的工具对象。

### [`LangSmithParams`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/LangSmithParams) {#member-LangSmithParams-3}

聊天模型追踪字段，如提供商、模型名、温度、最大 token 数和停止词。

### [`SerializedChatModel`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/SerializedChatModel) {#member-SerializedChatModel-4}

已序列化的聊天模型记录。

### [`SerializedLLM`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/SerializedLLM) {#member-SerializedLLM-5}

该模块定义的已序列化 LLM 记录。

### [`ToolChoice`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/ToolChoice) {#member-ToolChoice-6}

通过字符串或提供商特定对象设置工具选择方式，例如 `"auto"`、`"any"`、`"none"` 或具体工具名。支持情况因提供商而异。
