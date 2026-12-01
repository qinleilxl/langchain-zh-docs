---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/constructor
descriptionZh: "根据名称、说明和处理函数创建接受字符串输入的动态工具。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicTool/constructor"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L436
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
constructor(fields: DynamicToolInput<ToolOutputT, ToolEventT>);
```

此条目属于 [`DynamicTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool)。

根据名称、说明和处理函数创建接受字符串输入的动态工具。

## 参数 {#parameters}

### `fields` {#fields}

类型：`DynamicToolInput<ToolOutputT, ToolEventT>`。

用于初始化工具的字段。按工具类别提供名称、说明、处理函数，并在适用时提供输入模式。

相关类型：[`DynamicToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicToolInput)。

## 返回值 {#returns}

返回已初始化的 `DynamicTool` 实例。

相关类型：[`DynamicToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicToolInput)、[`DynamicTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool)。

