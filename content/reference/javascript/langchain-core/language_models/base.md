---
title: language_models/base
kind: module
source: https://reference.langchain.com/javascript/langchain-core/language_models/base
descriptionZh: "语言模型的公共基类、调用选项、工具定义与 token 计算函数。"
status: translated
qualifiedName: "@langchain/core/language_models/base"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

该入口定义聊天模型和文本模型共用的类型与行为。模型输入可为提示值、字符串或消息数组。调用级选项可通过 `RunnableConfig` 携带配置，并指定停止词或仅覆盖本次重试次数。

## 导入 {#signature}

```typescript
import { BaseLanguageModel, type BaseLanguageModelInput } from "@langchain/core/language_models/base";
```

## 函数 {#functions}

### [`calculateMaxTokens`](https://reference.langchain.com/javascript/langchain-core/language_models/base/calculateMaxTokens) {#member-calculateMaxTokens-0}

接收 `prompt` 与 `modelName`，返回模型上下文长度减去输入 token 数后的剩余空间；编码失败时按每四个字符约一个 token 估算。

### [`getEmbeddingContextSize`](https://reference.langchain.com/javascript/langchain-core/language_models/base/getEmbeddingContextSize) {#member-getEmbeddingContextSize-1}

返回指定嵌入模型的上下文长度，固定版本为 `text-embedding-ada-002` 返回 8191，其他值返回 2046。

### [`getModelContextSize`](https://reference.langchain.com/javascript/langchain-core/language_models/base/getModelContextSize) {#member-getModelContextSize-2}

返回指定模型的上下文窗口大小，以最大输入 token 数表示。固定版本汇总了 OpenAI、Anthropic 和 Google 的模型文档。

### [`getModelNameForTiktoken`](https://reference.langchain.com/javascript/langchain-core/language_models/base/getModelNameForTiktoken) {#member-getModelNameForTiktoken-3}

将模型名称归一化为 Tiktoken 识别的模型标识。

### [`isOpenAITool`](https://reference.langchain.com/javascript/langchain-core/language_models/base/isOpenAITool) {#member-isOpenAITool-4}

类型守卫，检查输入是否符合 OpenAI 工具定义。

## 类 {#classes}

### [`BaseLangChain`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain) {#member-BaseLangChain-0}

语言模型、链和工具的公共基类。

### [`BaseLanguageModel`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModel) {#member-BaseLanguageModel-1}

语言模型抽象基类，提供提示值处理和 token 计数等共用逻辑。

## 接口 {#interfaces}

### [`BaseFunctionCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseFunctionCallOptions) {#member-BaseFunctionCallOptions-0}

在通用调用选项上增加函数定义列表及函数调用选择。

### [`BaseLangChainParams`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams) {#member-BaseLangChainParams-1}

基类的初始化选项，包括日志详细程度及回调、标签、元数据等。

### [`BaseLanguageModelCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions) {#member-BaseLanguageModelCallOptions-2}

模型通用调用选项，包含停止词和仅对本次调用生效的重试次数覆盖。

### [`BaseLanguageModelInterface`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelInterface) {#member-BaseLanguageModelInterface-3}

用于不同版本 `@langchain/core` 互操作的基础接口，不应在补丁版本中改动。

### [`BaseLanguageModelParams`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelParams) {#member-BaseLanguageModelParams-4}

语言模型构造参数的基础接口，组合异步调用设置和链的设置，并可配置缓存。

### [`BaseLanguageModelTracingCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelTracingCallOptions) {#member-BaseLanguageModelTracingCallOptions-5}

附加到追踪记录的结构化输出方式与可选 JSON Schema。

### [`FunctionDefinition`](https://reference.langchain.com/javascript/langchain-core/language_models/base/FunctionDefinition) {#member-FunctionDefinition-6}

描述可供模型调用的函数，包括名称、参数模式和可选说明。

### [`TokenUsage`](https://reference.langchain.com/javascript/langchain-core/language_models/base/TokenUsage) {#member-TokenUsage-7}

LLM 调用返回的通用 token 用量结构。

### [`ToolDefinition`](https://reference.langchain.com/javascript/langchain-core/language_models/base/ToolDefinition) {#member-ToolDefinition-8}

将 `FunctionDefinition` 包装为 `type: "function"` 的工具定义。

## 类型别名 {#type-aliases}

### [`BaseLanguageModelInput`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelInput) {#member-BaseLanguageModelInput-0}

语言模型可接受的提示值、字符串或消息数组。

### [`FunctionCallOption`](https://reference.langchain.com/javascript/langchain-core/language_models/base/FunctionCallOption) {#member-FunctionCallOption-1}

以 `name` 指定所选函数。

### [`LanguageModelLike`](https://reference.langchain.com/javascript/langchain-core/language_models/base/LanguageModelLike) {#member-LanguageModelLike-2}

具有语言模型输入和输出约定的 Runnable。

### [`LanguageModelOutput`](https://reference.langchain.com/javascript/langchain-core/language_models/base/LanguageModelOutput) {#member-LanguageModelOutput-3}

语言模型的通用输出：消息或字符串。

### [`SerializedLLM`](https://reference.langchain.com/javascript/langchain-core/language_models/base/SerializedLLM) {#member-SerializedLLM-4}

已序列化的语言模型记录。

### [`StructuredOutputMethodOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputMethodOptions) {#member-StructuredOutputMethodOptions-5}

结构化输出选项，包括方法名称、是否保留原始消息以及严格模式。

### [`StructuredOutputType`](https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputType) {#member-StructuredOutputType-6}

从兼容的 Zod 对象模式推断出的输出类型。

### [`StructuredOutputMethodParams`](https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputMethodParams) {#member-StructuredOutputMethodParams-7}

旧版结构化输出参数，已弃用；改用 `StructuredOutputMethodOptions`，并把模式作为第一个参数传入。
