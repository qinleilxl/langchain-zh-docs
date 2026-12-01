---
title: language_models/structured_output
kind: module
source: https://reference.langchain.com/javascript/langchain-core/language_models/structured_output
descriptionZh: "根据模型的输出方式和模式选择解析器、校验并组装结构化输出。"
status: translated
qualifiedName: "@langchain/core/language_models/structured_output"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/structured_output.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

内容解析器处理模型传回的 JSON 文本（`jsonMode` 或 `jsonSchema`）；工具调用解析器处理函数调用或工具调用里的结构化参数。两类入口均可区分 Zod、Standard Schema 和普通 JSON Schema：最后一种情况只解析，不验证数据是否符合模式。

## 导入 {#signature}

```typescript
import { createContentParser, createFunctionCallingParser } from "@langchain/core/language_models/structured_output";
```

## 函数 {#functions}

### [`assembleStructuredOutputPipeline`](https://reference.langchain.com/javascript/langchain-core/language_models/structured_output/assembleStructuredOutputPipeline) {#member-assembleStructuredOutputPipeline-0}

将语言模型的输出传给解析器。若指定 `includeRaw`，返回 `{ raw, parsed }`；解析失败时 `parsed` 为 `null`，原始消息仍可用于排查。

### [`createContentParser`](https://reference.langchain.com/javascript/langchain-core/language_models/structured_output/createContentParser) {#member-createContentParser-1}

针对给定模式创建内容解析器：Zod 对应 `StructuredOutputParser`，Standard Schema 对应 `StandardSchemaOutputParser`，普通 JSON Schema 对应不验证模式的 `JsonOutputParser`。

### [`createFunctionCallingParser`](https://reference.langchain.com/javascript/langchain-core/language_models/structured_output/createFunctionCallingParser) {#member-createFunctionCallingParser-2}

针对给定模式创建工具调用解析器，按照模式类型选择 Zod 校验、Standard Schema 校验或仅解析。
