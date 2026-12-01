---
title: isStructuredTool
kind: function
source: https://reference.langchain.com/javascript/langchain-core/tools/isStructuredTool
descriptionZh: "检查对象是否符合结构化工具的运行时约定。"
status: translated
qualifiedName: "@langchain/core/tools/isStructuredTool"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L405
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export function isStructuredTool(
  tool?: StructuredToolInterface | ToolDefinition | JSONSchema
): tool is StructuredToolInterface
```

判断传入的值是否符合 `StructuredToolInterface`。

固定版本使用 `lc_namespace` 是否为数组来作运行时判断。

## 参数 {#parameters}

### `tool` {#tool}

类型：`ToolDefinition | JsonSchema7Type | StructuredToolInterface<ToolSchemaBase, any, any>`。

要判断是否符合 `StructuredToolInterface` 的值。

相关类型：[`ToolDefinition`](https://reference.langchain.com/javascript/langchain-core/language_models/base/ToolDefinition)、[`JsonSchema7Type`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7Type)、[`StructuredToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface)、[`ToolSchemaBase`](https://reference.langchain.com/javascript/langchain-core/tools/ToolSchemaBase)。

## 返回值 {#returns}

返回类型谓词 `tool is StructuredToolInterface`。

相关类型：[`ToolDefinition`](https://reference.langchain.com/javascript/langchain-core/language_models/base/ToolDefinition)、[`JsonSchema7Type`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7Type)、[`StructuredToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface)、[`ToolSchemaBase`](https://reference.langchain.com/javascript/langchain-core/tools/ToolSchemaBase)。

