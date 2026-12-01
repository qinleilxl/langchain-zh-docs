---
source: https://reference.langchain.com/javascript/langchain/chat_models/universal
title: chat_models/universal
kind: module
status: translated
version: 1.6.6
sourceDate: 2026-11-15
since: 1.1
qualifiedName: "langchain/chat_models/universal"
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/chat_models/universal.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
descriptionZh: 根据模型名称推断提供商、查找聊天模型类，或初始化可配置的聊天模型。
---

根据模型名称推断提供商、查找聊天模型类，或初始化可配置的聊天模型。

## 导入 {#signature}

```typescript
import { ... } from "langchain/chat_models/universal";
```

将示例中的 `...` 替换为要导入的标识符。

## 函数 {#functions}

### [`_inferModelProvider`](https://reference.langchain.com/javascript/langchain/chat_models/universal/_inferModelProvider) {#member-_inferModelProvider-0}

返回类型：`string | undefined`。

尝试根据给定的模型名称推断模型提供商。

### [`getChatModelByClassName`](https://reference.langchain.com/javascript/langchain/chat_models/universal/getChatModelByClassName) {#member-getChatModelByClassName-1}

返回类型：`Promise<any>`。

根据类名或模型提供商查找对应的聊天模型类。

### [`initChatModel`](https://reference.langchain.com/javascript/langchain/chat_models/universal/initChatModel) {#member-initChatModel-2}

返回类型：`Promise<ConfigurableModel<RunInput, CallOptions>>`。

根据模型名称和提供商初始化 `ChatModel`。必须先安装对应提供商的集成包。

## 接口 {#interfaces}

### [`ConfigurableChatModelCallOptions`](https://reference.langchain.com/javascript/langchain/chat_models/universal/ConfigurableChatModelCallOptions) {#member-ConfigurableChatModelCallOptions-0}

### [`InitChatModelFields`](https://reference.langchain.com/javascript/langchain/chat_models/universal/InitChatModelFields) {#member-InitChatModelFields-1}

## 类型别名 {#type-aliases}

### [`ChatModelProvider`](https://reference.langchain.com/javascript/langchain/chat_models/universal/ChatModelProvider) {#member-ChatModelProvider-0}

`ChatModelProvider: keyof typeof MODEL_PROVIDER_CONFIG`

### [`ConfigurableFields`](https://reference.langchain.com/javascript/langchain/chat_models/universal/ConfigurableFields) {#member-ConfigurableFields-1}

`ConfigurableFields: "any" | string[]`

## 变量 {#variables}

### `MODEL_PROVIDER_CONFIG` {#member-MODEL_PROVIDER_CONFIG-0}

`MODEL_PROVIDER_CONFIG: __type`
