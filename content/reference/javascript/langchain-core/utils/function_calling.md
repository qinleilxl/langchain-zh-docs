---
title: utils/function_calling
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/function_calling
descriptionZh: "识别 LangChain 工具结构，并转换为 OpenAI 函数和工具调用定义。"
status: translated
qualifiedName: "@langchain/core/utils/function_calling"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/function_calling.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

根据目标 API 选择函数定义或工具定义的转换函数。本模块也提供用于区分 LangChain 工具结构的类型守卫。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/function_calling";
```

## 函数 {#functions}

### [`convertToOpenAIFunction`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/convertToOpenAIFunction) {#member-convertToOpenAIFunction-0}

将 `StructuredTool` 或 `RunnableToolLike` 转为兼容 OpenAI 函数调用的定义。如果工具使用 Zod 模式，会先将其转成 JSON Schema，再作为 OpenAI 工具参数。

### [`convertToOpenAITool`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/convertToOpenAITool) {#member-convertToOpenAITool-1}

将 `StructuredTool` 或 `RunnableToolLike` 转为兼容 OpenAI 工具调用的定义。如果工具使用 Zod 模式，会将其转成工具参数所用的 JSON Schema。

### [`isLangChainTool`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/isLangChainTool) {#member-isLangChainTool-2}

判断值是否符合 `StructuredTool`、`RunnableTool` 或 `StructuredToolParams`。类型守卫将真值分支收窄到三者中最精简的接口 `StructuredToolParams`，它仍包含向语言模型传递工具时所需的属性。

### [`isRunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/isRunnableToolLike) {#member-isRunnableToolLike-3}

判断输入的工具是否符合 `RunnableToolLike`。

### [`isStructuredTool`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/isStructuredTool) {#member-isStructuredTool-4}

判断输入的工具是否符合 `StructuredToolInterface`。

### [`isStructuredToolParams`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/isStructuredToolParams) {#member-isStructuredToolParams-5}

判断工具对象是否具备 `StructuredToolParams` 所需的属性。
