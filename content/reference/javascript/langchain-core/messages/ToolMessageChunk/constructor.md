---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/ToolMessageChunk/constructor
descriptionZh: "传入工具消息字段对象。必填的 tool_call_id 用于将分块与该次工具调用关联。"
status: translated
qualifiedName: "@langchain/core/messages/ToolMessageChunk/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L181
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`ToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessageChunk) 的构造函数。

传入工具消息字段对象。必填的 `tool_call_id` 用于将分块与该次工具调用关联。

传入工具消息字段对象，包含工具调用 ID 与这次分块的内容。

## 签名 {#signature}

```typescript
constructor(fields: ToolMessageFields<TStructure>)
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`ToolMessageFields<TStructure>`。必填。工具消息字段对象。

## 返回值 {#returns}

`ToolMessageChunk<TStructure>`。构造一个工具消息分块实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L181)
