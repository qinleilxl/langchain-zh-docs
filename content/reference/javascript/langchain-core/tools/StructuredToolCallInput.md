---
title: StructuredToolCallInput
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput
descriptionZh: "结构化工具可接收的输入类型。"
status: translated
qualifiedName: "@langchain/core/tools/StructuredToolCallInput"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L185
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export type StructuredToolCallInput<
  SchemaT = ToolInputSchemaBase,
  SchemaInputT = ToolInputSchemaInputType<SchemaT>,
> =
  | (ToolInputSchemaOutputType<SchemaT> extends string ? string : never)
  | SchemaInputT
  | ToolCall;
```

定义执行工具调用时传给工具处理函数的输入类型。

`SchemaT` 是工具输入模式的类型，通常无需显式指定。`SchemaInputT` 描述模型生成的参数结构；使用 JSON Schema 时可显式设置它来检查处理函数的类型。

相关类型：[`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolCall)。

