---
title: collapseToolCallChunks
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/collapseToolCallChunks
descriptionZh: 将流式工具调用片段还原为完整调用。
status: translated
qualifiedName: "@langchain/core/messages/collapseToolCallChunks"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L580
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# collapseToolCallChunks

逐个处理片段，并与每组的第一个片段比较：

- 当前片段同时具有 ID 和 `index` 时，两项都必须匹配。
- 只有 ID 时按 ID 匹配，只有 `index` 时按索引匹配。
- 没有匹配项时另建一组。

每组的 `args` 字符串按输入顺序拼接。常规调用允许解析不完整的 JSON，但解析结果必须是不是 null、也不是数组的对象，且工具调用必须有 ID。对于提供方标记为 `isCustomTool: true` 的原始文本输入，只要有 ID，就直接把拼接的文本放在 `args.input` 中。

## 签名 {#signature}

```typescript
export function collapseToolCallChunks(chunks: ToolCallChunk[]): {
  tool_call_chunks: ToolCallChunk[];
  tool_calls: ToolCall[];
  invalid_tool_calls: InvalidToolCall[];
};
```

## 参数 {#parameters}

### `chunks` {#chunks}

类型：`ToolCallChunk[]`。必填。要合并的工具调用片段。

## 返回值 {#returns}

返回包含三个字段的对象：`tool_call_chunks` 保留原始输入；`tool_calls` 记录处理成功的调用；`invalid_tool_calls` 记录参数无法解析、缺少 ID 等无效调用。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L580)
