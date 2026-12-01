---
title: BaseToolkit
kind: class
source: https://reference.langchain.com/javascript/langchain-core/tools/BaseToolkit
descriptionZh: "将供智能体使用的多个工具组合成一个工具包。"
status: translated
qualifiedName: "@langchain/core/tools/BaseToolkit"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L581
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export abstract class BaseToolkit
```

LangChain 工具包的抽象基类。工具包把多个工具组合起来供智能体使用。子类必须实现 `tools` 属性，给出工具包包含的工具。

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/tools/BaseToolkit/constructor) {#member-constructor-0}

返回类型：`BaseToolkit`。

创建并初始化此类实例。

## 属性 {#properties}

### [`tools`](https://reference.langchain.com/javascript/langchain-core/tools/BaseToolkit/tools) {#member-tools-0}

类型：`StructuredToolInterface<ToolSchemaBase, any, any>[]`。

工具包中的工具列表，由子类提供。

相关类型：[`StructuredToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface)、[`ToolSchemaBase`](https://reference.langchain.com/javascript/langchain-core/tools/ToolSchemaBase)。

## 方法 {#methods}

### [`getTools`](https://reference.langchain.com/javascript/langchain-core/tools/BaseToolkit/getTools) {#member-getTools-0}

返回类型：`StructuredToolInterface<ToolSchemaBase, any, any>[]`。

返回此工具包的 `tools` 列表。

