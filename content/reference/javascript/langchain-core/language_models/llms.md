---
title: language_models/llms
kind: module
source: https://reference.langchain.com/javascript/langchain-core/language_models/llms
descriptionZh: "以字符串形式生成文本的 LLM 基类和简化实现接口。"
status: translated
qualifiedName: "@langchain/core/language_models/llms"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/llms.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

这里的 LLM 指文本补全模型。输入可经提示值统一处理，`invoke()` 返回文本；`generate()` 可对多个提示词返回候选生成结果。对于以消息为输出的模型，请参阅聊天模型模块。

## 导入 {#signature}

```typescript
import { BaseLLM, LLM } from "@langchain/core/language_models/llms";
```

## 类 {#classes}

### [`BaseLLM`](https://reference.langchain.com/javascript/langchain-core/language_models/llms/BaseLLM) {#member-BaseLLM-0}

文本 LLM 的抽象包装层，负责调用、生成、流式输出和缓存等流程；集成实现提供 `_generate()`。

### [`LLM`](https://reference.langchain.com/javascript/langchain-core/language_models/llms/LLM) {#member-LLM-1}

便于继承的文本模型类。子类实现较简单的 `_call()`，由此类组织完整的生成结果。

## 接口 {#interfaces}

### [`BaseLLMCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/llms/BaseLLMCallOptions) {#member-BaseLLMCallOptions-0}

文本模型的调用选项，继承通用语言模型调用选项。

### [`BaseLLMParams`](https://reference.langchain.com/javascript/langchain-core/language_models/llms/BaseLLMParams) {#member-BaseLLMParams-1}

文本模型的构造配置，继承通用语言模型参数。

## 类型别名 {#type-aliases}

### [`SerializedLLM`](https://reference.langchain.com/javascript/langchain-core/language_models/llms/SerializedLLM) {#member-SerializedLLM-0}

文本语言模型的序列化记录。
