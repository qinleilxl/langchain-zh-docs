---
title: messages/tool
kind: module
source: https://reference.langchain.com/javascript/langchain-core/messages/tool
descriptionZh: 聊天消息中的工具调用、工具结果及其流式片段。
status: translated
qualifiedName: "@langchain/core/messages/tool"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# messages/tool

此模块提供表示工具调用及其结果的类型、将原始工具调用解析成结构化对象的函数，以及相关的类型守卫。

## 导入路径 {#import}

```typescript
import { ToolMessage, defaultToolCallParser } from "@langchain/core/messages/tool";
```

## 函数 {#functions}

### [`defaultToolCallParser`](https://reference.langchain.com/javascript/langchain-core/messages/tool/defaultToolCallParser) {#member-defaultToolCallParser-0}

解析原始工具调用并分别返回成功与失败的结果。

### [`isDirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/tool/isDirectToolOutput) {#member-isDirectToolOutput-1}

检查结果是否带有可直接返回的工具输出标记。

### [`isToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/isToolMessage) {#member-isToolMessage-2}

检查输入是否为工具消息。此函数已弃用。

### [`isToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/tool/isToolMessageChunk) {#member-isToolMessageChunk-3}

检查输入是否为工具消息片段。此函数已弃用。

## 类 {#classes}

### [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage) {#member-ToolMessage-0}

表示一次工具调用的结果。

### [`ToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessageChunk) {#member-ToolMessageChunk-1}

可与同类片段拼接的工具消息片段。

## 接口 {#interfaces}

### [`DirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/tool/DirectToolOutput) {#member-DirectToolOutput-0}

标记能够由工具直接返回的值。

### [`InvalidToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/tool/InvalidToolCall) {#member-InvalidToolCall-1}

记录参数无法解析等原因导致的无效工具调用。

### [`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolCall) {#member-ToolCall-2}

描述工具调用的名称、参数和 ID。

### [`ToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolCallChunk) {#member-ToolCallChunk-3}

表示流式工具调用的一部分。

### [`ToolMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessageFields) {#member-ToolMessageFields-4}

构造工具消息时可传入的字段。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L1)
