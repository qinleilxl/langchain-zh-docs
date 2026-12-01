---
title: concat
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessageChunk/concat
descriptionZh: "将内容追加到当前工具消息分块，返回合并后的新对象。"
status: translated
qualifiedName: "@langchain/core/messages/tool/ToolMessageChunk/concat"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L192
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# concat

> `@langchain/core/messages` 中 [`ToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessageChunk) 的方法。

将内容追加到当前工具消息分块，返回合并后的新对象。

合并内容、额外输出和状态，保留当前分块的 `tool_call_id`。调用方应把同一次工具调用产生的分块拼在一起。

## 签名 {#signature}

```typescript
concat(chunk: ToolMessageChunk<TStructure>): ToolMessageChunk<TStructure>
```

## 参数 {#parameters}

### `chunk` {#chunk}

类型：`ToolMessageChunk<TStructure>`。必填。要追加的消息或消息分块。

## 返回值 {#returns}

`ToolMessageChunk<TStructure>`。合并后的消息分块。

## 相关文档 {#related-docs}

- [ChatOpenAI integration](https://docs.langchain.com/oss/javascript/integrations/chat/openai)
- [ChatOpenRouter integration](https://docs.langchain.com/oss/javascript/integrations/chat/openrouter)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L192)
