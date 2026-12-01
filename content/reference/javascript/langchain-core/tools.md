---
title: tools
kind: module
source: https://reference.langchain.com/javascript/langchain-core/tools
descriptionZh: "创建、描述和调用可以交给模型或智能体使用的工具。"
status: translated
qualifiedName: "@langchain/core/tools"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
import { ... } from "@langchain/core/tools";
```

创建、描述和调用可以交给模型或智能体使用的工具。

## 相关指南 {#related-docs}

- [Anthropic 集成](https://docs.langchain.com/oss/javascript/integrations/tools/anthropic)
- [OpenAI 集成](https://docs.langchain.com/oss/javascript/integrations/tools/openai)

## 函数 {#functions}

### [`isLangChainTool`](https://reference.langchain.com/javascript/langchain-core/tools/isLangChainTool) {#member-isLangChainTool-0}

判断对象能否作为 LangChain 工具使用。

判断值是否为结构化工具、Runnable 工具或结构化工具定义。返回的类型谓词为 `tool is StructuredToolParams`，因为这是三者中最小的接口，仍包含将工具交给大语言模型进行工具调用所需的属性。

### [`isRunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/tools/isRunnableToolLike) {#member-isRunnableToolLike-1}

判断值是否由 RunnableToolLike 封装为工具。

判断传入的值是否为 `RunnableToolLike` 对象。

### [`isStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/isStructuredTool) {#member-isStructuredTool-2}

检查对象是否符合结构化工具的运行时约定。

判断传入的值是否符合 `StructuredToolInterface`。

### [`isStructuredToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/isStructuredToolParams) {#member-isStructuredToolParams-3}

检查对象是否具有结构化工具定义所需的字段。

判断传入的值是否具有 `StructuredToolParams` 要求的属性。

### [`tool`](https://reference.langchain.com/javascript/langchain-core/tools/tool) {#member-tool-4}

根据处理函数和工具定义创建可调用的工具。

根据传入的函数、名称、说明和输入模式创建 `StructuredTool` 的实例。

输入模式可以是 Zod 或 JSON Schema，两种模式都支持验证。

## 类 {#classes}

### [`BaseToolkit`](https://reference.langchain.com/javascript/langchain-core/tools/BaseToolkit) {#member-BaseToolkit-0}

将供智能体使用的多个工具组合成一个工具包。

LangChain 工具包的抽象基类。工具包把多个工具组合起来供智能体使用。子类必须实现 `tools` 属性，给出工具包包含的工具。

### [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool) {#member-DynamicStructuredTool-1}

把函数封装成接受结构化输入的工具。

用函数、名称和说明动态创建一个接受结构化数据的工具。此类继承 `StructuredTool`，重写 `_call`，让工具在被调用时执行传入的函数。

输入模式可以是 Zod 模式或 JSON Schema。上游说明称传入 JSON Schema 时不会验证输入；固定版本的 `StructuredTool.call()` 实际上会验证 JSON Schema 格式的输入。参见下方的固定版本源码。

### [`DynamicTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool) {#member-DynamicTool-2}

把接受字符串的函数封装成工具。

从函数、名称和说明动态创建工具。

### [`StructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool) {#member-StructuredTool-3}

按输入模式验证工具参数的抽象基类。

接受按 Zod 模式定义的任意结构输入的工具基类。

### [`Tool`](https://reference.langchain.com/javascript/langchain-core/tools/Tool) {#member-Tool-4}

接受单个字符串输入的工具基类。

接受字符串输入的工具基类。

### [`ToolInputParsingException`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInputParsingException) {#member-ToolInputParsingException-5}

工具输入无法解析或不符合输入模式时抛出的异常。

处理工具输入解析失败的自定义异常。此类继承 JavaScript 内置的 `Error`，并增加可选的 `output` 属性，用于保存导致错误的输出。

## 接口 {#interfaces}

### [`BaseDynamicToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput) {#member-BaseDynamicToolInput-0}

动态工具与动态结构化工具共用的构造参数。

这是 `DynamicTool` 和 `DynamicStructuredTool` 两个类共用的构造参数接口。

### [`DynamicStructuredToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput) {#member-DynamicStructuredToolInput-1}

动态结构化工具的构造参数，包括处理函数和输入模式。

`DynamicStructuredTool` 类接收的构造参数。

### [`DynamicToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicToolInput) {#member-DynamicToolInput-2}

字符串工具的构造参数，包括实际处理输入的函数。

`DynamicTool` 类接收的构造参数。

### [`StructuredToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface) {#member-StructuredToolInterface-3}

定义结构化工具的名称、输入模式、调用方法等约定。

定义 LangChain 结构化工具接口。

结构化工具用输入模式描述大语言模型在 `ToolCall` 中生成的参数结构。

### [`StructuredToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolParams) {#member-StructuredToolParams-4}

向模型描述结构化工具所需的定义。

用于定义结构化工具的参数接口。

### [`ToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface) {#member-ToolInterface-5}

接受字符串输入的工具接口。

接受字符串输入的工具接口，通常由 `Tool` 类的子类实现。

### [`ToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams) {#member-ToolParams-6}

创建工具时可指定的通用参数。

各工具类通用的构造参数。

### [`ToolWrapperParams`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams) {#member-ToolWrapperParams-7}

交给 tool() 的工具名称、说明、输入模式和调用选项。

`tool()` 的工具定义参数。输入模式可以使用 Zod 或 JSON Schema；两者都支持输入验证。

## 类型别名 {#type-aliases}

### [`ClientTool`](https://reference.langchain.com/javascript/langchain-core/tools/ClientTool) {#member-ClientTool-0}

在客户端运行的工具类型。

### [`ContentAndArtifact`](https://reference.langchain.com/javascript/langchain-core/tools/ContentAndArtifact) {#member-ContentAndArtifact-1}

将消息内容与原始产物配对的二元组。

### [`ResponseFormat`](https://reference.langchain.com/javascript/langchain-core/tools/ResponseFormat) {#member-ResponseFormat-2}

指定工具返回消息内容，或同时返回内容和产物。

### [`ServerTool`](https://reference.langchain.com/javascript/langchain-core/tools/ServerTool) {#member-ServerTool-3}

由服务端执行的工具的定义对象。

### [`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput) {#member-StructuredToolCallInput-4}

结构化工具可接收的输入类型。

定义执行工具调用时传给工具处理函数的输入类型。

### [`ToolReturnType`](https://reference.langchain.com/javascript/langchain-core/tools/ToolReturnType) {#member-ToolReturnType-5}

根据输入、调用配置和原始结果推导工具返回类型。

决定 `StructuredTool.invoke()` 返回类型的条件类型。

- 如果原始输出符合 `DirectToolOutput`，原样返回。
- 如果配置中的 `toolCall.id` 为字符串，返回 `ToolMessage`。如果该 `id` 明确为 `undefined`，返回原始输出；如果它可选，返回类型是两者的联合。
- 若配置不能确定返回类型，输入是 `ToolCall` 时返回 `ToolMessage`，否则返回原始输出。

### [`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig) {#member-ToolRunnableConfig-6}

扩展 Runnable 配置，用于携带工具调用和运行时上下文。

### [`ToolRuntime`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRuntime) {#member-ToolRuntime-7}

工具处理函数可读取的运行时配置、状态和上下文。

工具执行系统可以自动向工具传入的运行时上下文。

上游说明用 `tool_runtime` 指代工具的运行时参数；TypeScript 示例把第二个参数声明为 `runtime: ToolRuntime`。运行时对象提供以下内容：

- `state`：当前图的状态。
- `toolCallId`：当前工具调用的 ID。
- `toolCall`：当前工具调用（如果有）。
- `config`：本次运行的 `RunnableConfig`，具体为 `ToolRunnableConfig`。
- `context`：运行时上下文。
- `store`：用于持久化数据的 `BaseStore` 实例；未设置时为 `null`。
- `writer`：用于发送流式输出的写入器；未设置时为 `null`。

不需要额外用 `Annotated` 包装该参数。

### [`ToolSchemaBase`](https://reference.langchain.com/javascript/langchain-core/tools/ToolSchemaBase) {#member-ToolSchemaBase-8}

工具输入模式支持的两类定义：Zod 模式和 JSON Schema。

定义 LangChain 工具可用的输入模式类型。

