---
title: StructuredToolParams
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolParams
descriptionZh: "向模型描述结构化工具所需的定义。"
status: translated
qualifiedName: "@langchain/core/tools/StructuredToolParams"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L135
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export interface StructuredToolParams extends Pick<
  StructuredToolInterface,
  "name" | "schema" | "extras"
> {
  description?: string;
}
```

用于定义结构化工具的参数接口。

## 基类 {#bases}

- [`Pick`](https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys)
- [`StructuredToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface)

## 属性 {#properties}

### [`description`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolParams/description) {#member-description-0}

类型：`string`。

交给模型的工具说明，可省略。

### [`extras`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolParams/extras) {#member-extras-1}

类型：`Record<string, unknown>`。

模型服务商专用的额外字段，可省略。

用于传递标准工具字段无法容纳的服务商配置。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### [`name`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolParams/name) {#member-name-2}

类型：`string`。

工具的名称。

### [`schema`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolParams/schema) {#member-schema-3}

类型：`ToolSchemaBase`。

用于描述工具参数的 Zod 模式。

相关类型：[`ToolSchemaBase`](https://reference.langchain.com/javascript/langchain-core/tools/ToolSchemaBase)。

