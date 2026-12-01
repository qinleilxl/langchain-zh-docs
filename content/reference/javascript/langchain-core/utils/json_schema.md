---
title: utils/json_schema
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/json_schema
descriptionZh: "将不同模式转成 JSON Schema，并进行比较与验证。"
status: translated
qualifiedName: "@langchain/core/utils/json_schema"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/json_schema.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

本模块提供模式转换和验证工具，同时重新导出常用的 JSON Schema 类型。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/json_schema";
```

## 函数 {#functions}

### [`deepCompareStrict`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/deepCompareStrict) {#member-deepCompareStrict-0}

从 `@cfworker/json-schema` 重新导出的深度严格比较函数。

### [`toJsonSchema`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/toJsonSchema) {#member-toJsonSchema-1}

将 Standard JSON Schema、Zod 模式或 JSON Schema 转成 JSON Schema。在不传自定义参数的情况下，结果按输入模式的引用缓存。

### [`validatesOnlyStrings`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/validatesOnlyStrings) {#member-validatesOnlyStrings-2}

检查 JSON Schema 是否只接受字符串。在递归引用或无法解析引用等边缘情况下，可能误判为不满足。

## 类 {#classes}

### [`Validator`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/Validator) {#member-Validator-0}

从 `@cfworker/json-schema` 重新导出的 JSON Schema 验证器。

## 类型别名 {#type-aliases}

### [`JsonSchema7ArrayType`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7ArrayType) {#member-JsonSchema7ArrayType-0}

JSON Schema 第 7 草案中数组模式的类型。

### [`JsonSchema7NullableType`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7NullableType) {#member-JsonSchema7NullableType-1}

JSON Schema 第 7 草案中支持空值的模式类型。

### [`JsonSchema7NumberType`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7NumberType) {#member-JsonSchema7NumberType-2}

JSON Schema 第 7 草案中数值模式的类型。

### [`JsonSchema7ObjectType`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7ObjectType) {#member-JsonSchema7ObjectType-3}

JSON Schema 第 7 草案中对象模式的类型。

### [`JsonSchema7StringType`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7StringType) {#member-JsonSchema7StringType-4}

JSON Schema 第 7 草案中字符串模式的类型。

### [`JsonSchema7Type`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7Type) {#member-JsonSchema7Type-5}

JSON Schema 第 7 草案中多种模式类型的联合。

### [`ToJSONSchemaParams`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/ToJSONSchemaParams) {#member-ToJSONSchemaParams-6}

Zod 转换到 JSON Schema 时使用的可选参数类型。

### [`JSONSchema`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JSONSchema) {#member-JSONSchema-7}

JSON Schema 的类型。
