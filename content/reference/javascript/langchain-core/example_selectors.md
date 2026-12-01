---
title: example_selectors
kind: module
source: https://reference.langchain.com/javascript/langchain-core/example_selectors
descriptionZh: "根据长度、语义相似度或模型条件选择示例和提示。"
status: translated
qualifiedName: "@langchain/core/example_selectors"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/example_selectors/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

示例选择器用来确定哪些示例进入提示；提示选择器根据语言模型选择应使用的完整提示。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/example_selectors";
```

## 函数 {#functions}

### [`isChatModel`](https://reference.langchain.com/javascript/langchain-core/example_selectors/isChatModel) {#member-isChatModel-0}

类型守卫，判断给定语言模型是否为 `BaseChatModel`。

### [`isLLM`](https://reference.langchain.com/javascript/langchain-core/example_selectors/isLLM) {#member-isLLM-1}

类型守卫，判断给定语言模型是否为 `BaseLLM`。

## 类 {#classes}

### [`BaseExampleSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/BaseExampleSelector) {#member-BaseExampleSelector-0}

示例选择器的基类。

### [`BasePromptSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/BasePromptSelector) {#member-BasePromptSelector-1}

为给定语言模型选择提示的抽象接口。

### [`ConditionalPromptSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/ConditionalPromptSelector) {#member-ConditionalPromptSelector-2}

`BasePromptSelector` 的具体实现，按一组条件选择提示。没有条件符合时返回默认提示。

### [`LengthBasedExampleSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/LengthBasedExampleSelector) {#member-LengthBasedExampleSelector-3}

按长度选择示例，使选中示例的总长度不超过指定上限。

### [`SemanticSimilarityExampleSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/SemanticSimilarityExampleSelector) {#member-SemanticSimilarityExampleSelector-4}

继承 `BaseExampleSelector`，按语义相似度选取示例。

## 接口 {#interfaces}

### [`LengthBasedExampleSelectorInput`](https://reference.langchain.com/javascript/langchain-core/example_selectors/LengthBasedExampleSelectorInput) {#member-LengthBasedExampleSelectorInput-0}

`LengthBasedExampleSelector` 的输入参数。

## 类型别名 {#type-aliases}

### [`BaseGetPromptAsyncOptions`](https://reference.langchain.com/javascript/langchain-core/example_selectors/BaseGetPromptAsyncOptions) {#member-BaseGetPromptAsyncOptions-0}

异步获取提示时使用的基本选项。

### [`SemanticSimilarityExampleSelectorInput`](https://reference.langchain.com/javascript/langchain-core/example_selectors/SemanticSimilarityExampleSelectorInput) {#member-SemanticSimilarityExampleSelectorInput-1}

`SemanticSimilarityExampleSelector` 的输入数据。
