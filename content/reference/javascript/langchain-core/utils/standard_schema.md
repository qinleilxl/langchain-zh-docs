---
title: utils/standard_schema
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/standard_schema
descriptionZh: "判断模式能否在运行时验证输入，或导出 JSON Schema。"
status: translated
qualifiedName: "@langchain/core/utils/standard_schema"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/standard_schema.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

Standard Schema 用于运行时验证，Standard JSON Schema 用于将模式转换为 JSON Schema。本模块提供检查两种接口的类型守卫。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/standard_schema";
```

## 函数 {#functions}

### [`isSerializableSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/isSerializableSchema) {#member-isSerializableSchema-0}

判断模式是否同时支持运行时验证和 JSON Schema 生成，即同时提供 `~standard.validate` 和 `~standard.jsonSchema`。例如，验证 LLM 输出时使用前者。

### [`isStandardJsonSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/isStandardJsonSchema) {#member-isStandardJsonSchema-1}

Standard JSON Schema V1 的类型守卫。值具有 `~standard.jsonSchema` 时返回 `true`，表示它可以转换成 JSON Schema 对象，例如作为工具定义发送给 LLM。

### [`isStandardSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/isStandardSchema) {#member-isStandardSchema-2}

Standard Schema V1 的类型守卫。值具有 `~standard.validate` 时返回 `true`，表示它可在运行时验证未知值，例如解析 LLM 输出。

## 类型别名 {#type-aliases}

### [`SerializableSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/SerializableSchema) {#member-SerializableSchema-0}

同时支持运行时验证和生成 JSON Schema 的模式类型。传给 `withStructuredOutput()` 的此类模式必须满足这两项接口。
