---
title: convertLangChainToolCallToOpenAI
kind: function
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/convertLangChainToolCallToOpenAI
descriptionZh: "将 LangChain 工具调用转换为 OpenAI 工具调用格式。"
status: translated
qualifiedName: "@langchain/core/output_parsers/openai_tools/convertLangChainToolCallToOpenAI"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/openai_tools/json_output_tools_parsers.ts#L93
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# convertLangChainToolCallToOpenAI

> `@langchain/core/output_parsers/openai_tools` 函数。自 v1.4 起提供。

## 签名 {#signature}

```typescript
convertLangChainToolCallToOpenAI(toolCall: ToolCall): __type
```

## 参数 {#parameters}

### `toolCall` {#toolCall}

类型：`ToolCall`。必填。要转换的工具调用。

## 返回值 {#returns}

`__type`

## 实现说明

按固定版本源码，如果工具调用没有 `id`，函数会抛出错误。调用参数会序列化为 JSON 字符串。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/openai_tools/json_output_tools_parsers.ts#L93)
