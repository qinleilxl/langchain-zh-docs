---
title: callbacks/manager
kind: module
source: https://reference.langchain.com/javascript/langchain-core/callbacks/manager
descriptionZh: "管理组件回调以及链、模型、检索器和工具的单次运行。"
status: translated
qualifiedName: "@langchain/core/callbacks/manager"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/callbacks/manager.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

回调管理器组织处理器及其配置。专用运行管理器把事件关联到具体的链、模型、检索器或工具运行。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/callbacks/manager";
```

## 函数 {#functions}

### [`ensureHandler`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/ensureHandler) {#member-ensureHandler-0}

将回调配置中的单个处理器归一化为回调处理器对象。

### [`parseCallbackConfigArg`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/parseCallbackConfigArg) {#member-parseCallbackConfigArg-1}

将回调参数解析为可运行组件配置。

## 类 {#classes}

### [`BaseCallbackManager`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackManager) {#member-BaseCallbackManager-0}

管理 LangChain 各组件的回调。

### [`BaseRunManager`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseRunManager) {#member-BaseRunManager-1}

LangChain 运行管理器的基类。

### [`CallbackManager`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManager) {#member-CallbackManager-2}

分发运行事件，并为开始运行的各类组件创建相应的运行管理器。

### [`CallbackManagerForChainRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForChainRun) {#member-CallbackManagerForChainRun-3}

链单次运行使用的回调管理器，继承自运行管理器基类。

### [`CallbackManagerForLLMRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForLLMRun) {#member-CallbackManagerForLLMRun-4}

大语言模型单次运行使用的回调管理器，继承自运行管理器基类。

### [`CallbackManagerForRetrieverRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForRetrieverRun) {#member-CallbackManagerForRetrieverRun-5}

管理检索器运行的回调。

### [`CallbackManagerForToolRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForToolRun) {#member-CallbackManagerForToolRun-6}

工具单次运行使用的回调管理器，继承自运行管理器基类。

## 接口 {#interfaces}

### [`BaseCallbackConfig`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackConfig) {#member-BaseCallbackConfig-0}

基础回调配置，可包含处理器、标签和元数据。

### [`CallbackManagerOptions`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerOptions) {#member-CallbackManagerOptions-1}

回调管理器的选项。

## 类型别名 {#type-aliases}

### [`Callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/Callbacks) {#member-Callbacks-0}

回调参数类型，可以传入回调处理器数组或回调管理器。
