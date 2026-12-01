---
title: ToolSchemaBase
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/tools/ToolSchemaBase
descriptionZh: "工具输入模式支持的两类定义：Zod 模式和 JSON Schema。"
status: translated
qualifiedName: "@langchain/core/tools/ToolSchemaBase"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L81
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export type ToolInputSchemaBase = InteropZodType | JSONSchema;
```

定义 LangChain 工具可用的输入模式类型。

公开名称 `ToolSchemaBase` 是固定版本源码中 `ToolInputSchemaBase` 的导出别名。

## 导出别名 {#export-alias}

```typescript
export type { ToolInputSchemaBase as ToolSchemaBase } from "./types.js";
```

相关类型：[`InteropZodType`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodType)、[`JsonSchema7Type`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7Type)。

