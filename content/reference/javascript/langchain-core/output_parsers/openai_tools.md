---
title: output_parsers/openai_tools
kind: module
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools
descriptionZh: "解析 OpenAI 工具调用及其 JSON 参数，并表示无法解析的调用。"
status: translated
qualifiedName: "@langchain/core/output_parsers/openai_tools"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/openai_tools/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

用这些解析器读取模型返回的一个或多个工具调用，也可以使用辅助函数在 LangChain 和 OpenAI 格式之间转换。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/output_parsers/openai_tools";
```

## 函数 {#functions}

### [`convertLangChainToolCallToOpenAI`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/convertLangChainToolCallToOpenAI) {#member-convertLangChainToolCallToOpenAI-0}

将 LangChain 工具调用转换为 OpenAI 表示。

### [`makeInvalidToolCall`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/makeInvalidToolCall) {#member-makeInvalidToolCall-1}

从原工具调用和错误说明创建无法解析的调用记录。

### [`parseToolCall`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/parseToolCall) {#member-parseToolCall-2}

从 OpenAI 工具调用读取工具名及 JSON 参数，并按配置处理部分结果或调用 ID。

## 类 {#classes}

### [`JsonOutputKeyToolsParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParser) {#member-JsonOutputKeyToolsParser-0}

只预期调用一个工具时，将支持工具调用的大语言模型输出解析为 JSON 对象。

### [`JsonOutputToolsParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser) {#member-JsonOutputToolsParser-1}

将支持工具调用的大语言模型输出解析为 JSON 工具调用结果。

## 类型别名 {#type-aliases}

### [`JsonOutputKeyToolsParserParams`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParserParams) {#member-JsonOutputKeyToolsParserParams-0}

指定工具键的 JSON 输出解析器所用参数。

### [`JsonOutputKeyToolsParserParamsInterop`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParserParamsInterop) {#member-JsonOutputKeyToolsParserParamsInterop-1}

指定工具键的解析器的互操作参数。

### [`JsonOutputKeyToolsParserParamsSerializable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParserParamsSerializable) {#member-JsonOutputKeyToolsParserParamsSerializable-2}

指定工具键的解析器的可序列化参数。

### [`JsonOutputToolsParserParams`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputToolsParserParams) {#member-JsonOutputToolsParserParams-3}

通用 JSON 工具调用解析器所用参数。

### [`ParsedToolCall`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/ParsedToolCall) {#member-ParsedToolCall-4}

解析完成的工具调用记录类型。
