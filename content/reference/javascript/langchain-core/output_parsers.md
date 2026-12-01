---
title: output_parsers
kind: module
source: https://reference.langchain.com/javascript/langchain-core/output_parsers
descriptionZh: "将语言模型输出解析为文本、字节、列表、JSON、XML 或遵循指定模式的结构。"
status: translated
qualifiedName: "@langchain/core/output_parsers"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

可根据所需输出选择解析器；支持流式输入的基类也可作为自定义解析器的起点。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/output_parsers";
```

## 函数 {#functions}

### [`parseJsonMarkdown`](https://reference.langchain.com/javascript/langchain-core/output_parsers/parseJsonMarkdown) {#member-parseJsonMarkdown-0}

从 Markdown 代码块或纯文本中取出并解析 JSON。

### [`parsePartialJson`](https://reference.langchain.com/javascript/langchain-core/output_parsers/parsePartialJson) {#member-parsePartialJson-1}

尝试解析尚未接收完整的 JSON 字符串。

### [`parseXMLMarkdown`](https://reference.langchain.com/javascript/langchain-core/output_parsers/parseXMLMarkdown) {#member-parseXMLMarkdown-2}

从 Markdown 代码块或输入文本中提取 XML。

## 类 {#classes}

### [`AsymmetricStructuredOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/AsymmetricStructuredOutputParser) {#member-AsymmetricStructuredOutputParser-0}

处理不同输入模式和输出模式的 `StructuredOutputParser`。

### [`BaseCumulativeTransformOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser) {#member-BaseCumulativeTransformOutputParser-1}

可处理流式输入的解析器基类。继承 `BaseTransformOutputParser`，并提供将解析结果转换为差异的机制。

### [`BaseLLMOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser) {#member-BaseLLMOutputParser-2}

解析大语言模型调用结果的抽象基类，提供解析调用结果和传入输入以调用解析器的方法。

### [`BaseOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser) {#member-BaseOutputParser-3}

解析大语言模型调用结果的基类。

### [`BaseTransformOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser) {#member-BaseTransformOutputParser-4}

解析大语言模型结果并支持流式输入的基类。

### [`BytesOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BytesOutputParser) {#member-BytesOutputParser-5}

从 `LLMResult` 取出最可能的文本结果并将其编码为字节。

### [`CommaSeparatedListOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/CommaSeparatedListOutputParser) {#member-CommaSeparatedListOutputParser-6}

将大语言模型的调用结果解析为以逗号分隔的列表。

### [`CustomListOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/CustomListOutputParser) {#member-CustomListOutputParser-7}

将大语言模型的调用结果解析为指定长度、使用指定分隔符的列表。

### [`JsonMarkdownStructuredOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonMarkdownStructuredOutputParser) {#member-JsonMarkdownStructuredOutputParser-8}

`StructuredOutputParser` 的一种实现，用于解析 Markdown 代码块中的 JSON 数据。

### [`JsonOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonOutputParser) {#member-JsonOutputParser-9}

将大语言模型输出解析为 JSON 对象。

### [`ListOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/ListOutputParser) {#member-ListOutputParser-10}

将大语言模型调用结果解析为列表的基类。

### [`MarkdownListOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/MarkdownListOutputParser) {#member-MarkdownListOutputParser-11}

将大语言模型调用结果中的 Markdown 列表解析为列表。

### [`NumberedListOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/NumberedListOutputParser) {#member-NumberedListOutputParser-12}

将大语言模型调用结果中的编号列表解析为列表。

### [`OutputParserException`](https://reference.langchain.com/javascript/langchain-core/output_parsers/OutputParserException) {#member-OutputParserException-13}

解析失败时应抛出的异常。它将解析错误与解析器内部发生的其他代码或执行错误区分开来，调用方可捕获并尝试修正解析错误，其他错误则继续抛出。

### [`StandardSchemaOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StandardSchemaOutputParser) {#member-StandardSchemaOutputParser-14}

使用 Standard Schema 解析大语言模型调用结果。

### [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser) {#member-StringOutputParser-15}

从 `LLMResult` 取出最可能的文本结果。

### [`StructuredOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StructuredOutputParser) {#member-StructuredOutputParser-16}

将大语言模型的调用结果解析为结构化数据。

### [`XMLOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser) {#member-XMLOutputParser-17}

处理流式输入的 XML 解析器。继承 `BaseTransformOutputParser`，并提供将解析结果转换为差异的机制。

## 接口 {#interfaces}

### [`AsymmetricStructuredOutputParserFields`](https://reference.langchain.com/javascript/langchain-core/output_parsers/AsymmetricStructuredOutputParserFields) {#member-AsymmetricStructuredOutputParserFields-0}

配置非对称结构化输出解析器时使用的字段。

### [`FormatInstructionsOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/FormatInstructionsOptions) {#member-FormatInstructionsOptions-1}

生成格式说明的选项。

### [`JsonMarkdownFormatInstructionsOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonMarkdownFormatInstructionsOptions) {#member-JsonMarkdownFormatInstructionsOptions-2}

生成 JSON Markdown 格式说明的选项。

### [`XMLOutputParserFields`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParserFields) {#member-XMLOutputParserFields-3}

XML 输出解析器的配置字段。

## 类型别名 {#type-aliases}

### [`BaseCumulativeTransformOutputParserInput`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParserInput) {#member-BaseCumulativeTransformOutputParserInput-0}

累积式流转换解析器的输入配置。

### [`Content`](https://reference.langchain.com/javascript/langchain-core/output_parsers/Content) {#member-Content-1}

累积式流转换解析器可处理的内容。

### [`JsonMarkdownStructuredOutputParserInput`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonMarkdownStructuredOutputParserInput) {#member-JsonMarkdownStructuredOutputParserInput-2}

JSON Markdown 结构化输出解析器的输入配置。

### [`XMLResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLResult) {#member-XMLResult-3}

XML 解析结果类型。

## 变量 {#variables}

### `XML_FORMAT_INSTRUCTIONS` {#member-XML_FORMAT_INSTRUCTIONS-0}

提示模型按 XML 输出的格式说明模板。
