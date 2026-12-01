---
title: callbacks/base
kind: module
source: https://reference.langchain.com/javascript/langchain-core/callbacks/base
descriptionZh: "LangChain 回调处理器的基类、接口和类型检查函数。"
status: translated
qualifiedName: "@langchain/core/callbacks/base"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/callbacks/base.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

模型、链等组件通过回调报告运行事件。处理器可以选择要处理的事件，也可以声明希望接收的流式事件类型。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/callbacks/base";
```

## 函数 {#functions}

### [`callbackHandlerPrefersChatModelStreamEvents`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/callbackHandlerPrefersChatModelStreamEvents) {#member-callbackHandlerPrefersChatModelStreamEvents-0}

检查回调处理器是否声明优先接收聊天模型流事件。

### [`callbackHandlerPrefersStreaming`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/callbackHandlerPrefersStreaming) {#member-callbackHandlerPrefersStreaming-1}

检查回调处理器是否声明优先接收流式响应。

### [`isBaseCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/isBaseCallbackHandler) {#member-isBaseCallbackHandler-2}

判断一个值是否为基础回调处理器。

## 类 {#classes}

### [`BaseCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/BaseCallbackHandler) {#member-BaseCallbackHandler-0}

创建 LangChain 回调处理器的抽象基类。派生类可以覆写所需的可选方法，处理应用运行中的不同事件。

## 接口 {#interfaces}

### [`BaseCallbackHandlerInput`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/BaseCallbackHandlerInput) {#member-BaseCallbackHandlerInput-0}

`BaseCallbackHandler` 的输入参数。可以指定处理器应忽略哪些事件。

### [`CallbackHandlerMethods`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/CallbackHandlerMethods) {#member-CallbackHandlerMethods-1}

回调基础接口。所有方法都是可选的；已实现的方法会在相应时机被调用，未实现的方法会被跳过。每次调用都会收到由 `CallbackManager` 生成的当前大语言模型、聊天模型或链的运行 ID。

### [`CallbackHandlerPrefersChatModelStreamEvents`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/CallbackHandlerPrefersChatModelStreamEvents) {#member-CallbackHandlerPrefersChatModelStreamEvents-2}

适用于优先接收聊天模型流事件，而不是旧式词元或分块回调的处理器。

### [`CallbackHandlerPrefersStreaming`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/CallbackHandlerPrefersStreaming) {#member-CallbackHandlerPrefersStreaming-3}

允许处理器声明希望接收模型的流式响应，还是一次性接收完整响应。

### [`NewTokenIndices`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/NewTokenIndices) {#member-NewTokenIndices-4}

大语言模型或聊天模型在流式输出中生成新词元时使用的索引。

## 类型别名 {#type-aliases}

### [`HandleLLMNewTokenCallbackFields`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/HandleLLMNewTokenCallbackFields) {#member-HandleLLMNewTokenCallbackFields-0}

大语言模型新词元回调的附加字段。
