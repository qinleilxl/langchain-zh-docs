---
title: memory
kind: module
source: https://reference.langchain.com/javascript/langchain-core/memory
descriptionZh: "链的记忆接口和选择输入、输出字段的辅助函数。"
status: translated
qualifiedName: "@langchain/core/memory"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/memory.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

记忆用于保留链先前运行的状态，并把有关信息加入后续运行的输入。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/memory";
```

## 函数 {#functions}

### [`getInputValue`](https://reference.langchain.com/javascript/langchain-core/memory/getInputValue) {#member-getInputValue-0}

为记忆选择输入值。只有一项输入时直接使用它；有多项时必须指定 `inputKey`。

### [`getOutputValue`](https://reference.langchain.com/javascript/langchain-core/memory/getOutputValue) {#member-getOutputValue-1}

为记忆选择输出值。只有一项输出时直接使用它；有多项时必须指定 `outputKey`，否则报错。

### [`getPromptInputKey`](https://reference.langchain.com/javascript/langchain-core/memory/getPromptInputKey) {#member-getPromptInputKey-2}

排除记忆变量和 `stop` 后，找出提示的输入键。如果剩下的键不恰好是一个，则报错。

## 类 {#classes}

### [`BaseMemory`](https://reference.langchain.com/javascript/langchain-core/memory/BaseMemory) {#member-BaseMemory-0}

LangChain 链的记忆抽象基类，供实现读取记忆变量及保存输入、输出上下文。

## 类型别名 {#type-aliases}

### [`InputValues`](https://reference.langchain.com/javascript/langchain-core/memory/InputValues) {#member-InputValues-0}

链输入值的映射。键为字符串，值可以是任意类型。

### [`MemoryVariables`](https://reference.langchain.com/javascript/langchain-core/memory/MemoryVariables) {#member-MemoryVariables-1}

链的记忆变量映射。键为字符串，值可以是任意类型。

### [`OutputValues`](https://reference.langchain.com/javascript/langchain-core/memory/OutputValues) {#member-OutputValues-2}

链输出值的映射。键为字符串，值可以是任意类型。
