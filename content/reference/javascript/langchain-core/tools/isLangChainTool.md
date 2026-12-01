---
title: isLangChainTool
kind: function
source: https://reference.langchain.com/javascript/langchain-core/tools/isLangChainTool
descriptionZh: "判断对象能否作为 LangChain 工具使用。"
status: translated
qualifiedName: "@langchain/core/tools/isLangChainTool"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L464
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export function isLangChainTool(tool?: unknown): tool is StructuredToolParams
```

判断值是否为结构化工具、Runnable 工具或结构化工具定义。返回的类型谓词为 `tool is StructuredToolParams`，因为这是三者中最小的接口，仍包含将工具交给大语言模型进行工具调用所需的属性。

此函数只检查是否符合这三类工具中的任意一种，不会执行工具。

## 参数 {#parameters}

### `tool` {#tool}

类型：`unknown`。

要判断是否为 LangChain 工具的值。

## 返回值 {#returns}

返回类型谓词 `tool is StructuredToolParams`。判断通过时，可在 TypeScript 中将该值收窄到 `StructuredToolParams`。

相关类型：[`StructuredToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolParams)。

