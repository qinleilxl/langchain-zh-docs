---
title: output_parsers/openai_functions
kind: module
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_functions
descriptionZh: "解析 OpenAI 函数调用的输出、参数和指定 JSON 字段。"
status: translated
qualifiedName: "@langchain/core/output_parsers/openai_functions"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/openai_functions/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

此模块按所需返回值提供不同解析器：函数调用结果、JSON 参数，或 JSON 对象中的单个属性。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/output_parsers/openai_functions";
```

## 类 {#classes}

### [`JsonKeyOutputFunctionsParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_functions/JsonKeyOutputFunctionsParser) {#member-JsonKeyOutputFunctionsParser-0}

将大语言模型输出解析为 JSON 对象，并返回指定属性。底层使用 `JsonOutputFunctionsParser`。

### [`JsonOutputFunctionsParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_functions/JsonOutputFunctionsParser) {#member-JsonOutputFunctionsParser-1}

将大语言模型输出解析为 JSON 对象。底层使用 `OutputFunctionsParser`。

### [`OutputFunctionsParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_functions/OutputFunctionsParser) {#member-OutputFunctionsParser-2}

解析大语言模型的函数调用输出，可配置为仅返回调用参数。

## 类型别名 {#type-aliases}

### [`FunctionParameters`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_functions/FunctionParameters) {#member-FunctionParameters-0}

表示函数在 JSON Schema 中可提供的参数定义。
