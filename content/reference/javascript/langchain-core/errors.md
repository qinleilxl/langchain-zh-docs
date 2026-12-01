---
title: errors
kind: module
source: https://reference.langchain.com/javascript/langchain-core/errors
descriptionZh: "LangChain 错误类型、错误命名空间和重试标记工具。"
status: translated
qualifiedName: "@langchain/core/errors"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/errors/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

错误类型用于区分上下文超限、运行中止和模型拒绝等情况。还可以在保留原错误类型的同时标记能否重试。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/errors";
```

## 函数 {#functions}

### [`getRetryable`](https://reference.langchain.com/javascript/langchain-core/errors/getRetryable) {#member-getRetryable-0}

读取错误的重试标记。

### [`stampRetryable`](https://reference.langchain.com/javascript/langchain-core/errors/stampRetryable) {#member-stampRetryable-1}

标记某个错误能否安全重试。它只给错误对象本身加上一个不可枚举的 Symbol，保留原有类和对象结构，因此也适用于提供方 SDK 的错误。

### [`addLangChainErrorFields`](https://reference.langchain.com/javascript/langchain-core/errors/addLangChainErrorFields) {#member-addLangChainErrorFields-2}

为错误添加 LangChain 错误码，并在错误消息中补上对应的故障排查链接。

## 类 {#classes}

### [`ContextOverflowError`](https://reference.langchain.com/javascript/langchain-core/errors/ContextOverflowError) {#member-ContextOverflowError-0}

表示模型上下文窗口超限。把提示词元、历史消息或指令组合后，如果超过模型单次请求能处理的上下文大小或词元上限，就会抛出此错误。大多数模型都限制上下文中的词元或字符数，超过限制就无法继续执行。`ContextOverflowError` 继承 `LangChainError`，使用 `"context-overflow"` 标记。

### [`LangChainError`](https://reference.langchain.com/javascript/langchain-core/errors/LangChainError) {#member-LangChainError-1}

LangChain 错误的基类。所有 LangChain 错误类都应直接或间接继承它。使用 `LangChainError.isInstance(obj)` 检查某个对象是否为任意一种 LangChain 错误。

### [`ModelAbortError`](https://reference.langchain.com/javascript/langchain-core/errors/ModelAbortError) {#member-ModelAbortError-2}

表示模型操作已中止。调用、流式输出或批处理在完成前被取消时抛出此错误，常见原因是用户发送中止信号（例如通过 `AbortController`）或上游发出取消事件。可读取中断前模型已产生的部分输出，用来恢复任务、调试问题或向用户显示已有结果。

### [`ModelRefusalError`](https://reference.langchain.com/javascript/langchain-core/errors/ModelRefusalError) {#member-ModelRefusalError-3}

表示模型拒绝作答。提供方通常把此类拒绝（例如因安全政策而拒绝）作为成功响应返回。如果无法将拒绝当作答案，例如结构化输出无内容可解析，或智能体使用拒答中间件，LangChain 就会抛出此错误。该类继承 `LangChainError`，带有 `"model-refusal"` 标记。重复相同请求通常无效，因此此错误会标记为不可重试。

## 类型别名 {#type-aliases}

### [`BrandedClass`](https://reference.langchain.com/javascript/langchain-core/errors/BrandedClass) {#member-BrandedClass-0}

`Namespace.brand()` 的返回类型：保留原基类，并与支持多态的 `isInstance` 类型守卫求交集。

### [`LangChainErrorCodes`](https://reference.langchain.com/javascript/langchain-core/errors/LangChainErrorCodes) {#member-LangChainErrorCodes-1}

LangChain 错误码的联合类型。

## 变量 {#variables}

### `ns` {#member-ns-0}

所有 LangChain 错误共用的命名空间。
