---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/constructor
descriptionZh: "根据名称、说明、处理函数和输入模式创建动态结构化工具。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/constructor"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L519
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
constructor(
  fields: DynamicStructuredToolInput<
    SchemaT,
    SchemaOutputT,
    ToolOutputT,
    ToolEventT
  > & {
    name: NameT;
  }
);
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

根据名称、说明、处理函数和输入模式创建动态结构化工具。

## 参数 {#parameters}

### `fields` {#fields}

用于初始化工具的字段。按工具类别提供名称、说明、处理函数，并在适用时提供输入模式。

相关类型：[`DynamicStructuredToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput)。

## 返回值 {#returns}

返回已初始化的 `DynamicStructuredTool` 实例。

相关类型：[`ToolSchemaBase`](https://reference.langchain.com/javascript/langchain-core/tools/ToolSchemaBase)、[`DynamicStructuredToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput)、[`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

