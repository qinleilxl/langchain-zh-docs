---
title: ToolCallChunk
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolCallChunk
descriptionZh: 表示流式响应中一次工具调用的部分数据。
status: translated
qualifiedName: "@langchain/core/messages/tool/ToolCallChunk"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L293
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ToolCallChunk

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示流式响应中一次工具调用的部分数据。

合并 [`AIMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk) 时，具有相同且已定义 `index` 的调用分块会合并，同一字符串字段会拼接。可通过 `concat()` 合并消息分块。

## 签名 {#signature}

```typescript
export interface ToolCallChunk<TName extends string = string> {
  readonly type?: "tool_call_chunk";
  id?: string;
  name?: TName;
  args?: string;
  index?: number;
}
```

## 属性 {#properties}

### `args` {#member-args-0}

类型：`string`。可选。工具调用参数的 JSON 字符串片段。

### `id` {#member-id-1}

类型：`string`。可选。工具调用 ID 的片段。

### `index` {#member-index-2}

类型：`number`。可选。此工具调用在序列中的索引，用于识别哪些分块属于同一次调用。

### `name` {#member-name-3}

类型：`TName`。可选。要调用的工具名称的片段。

### `type` {#member-type-4}

类型：`"tool_call_chunk"`。可选，只读。工具调用分块的类型标记。

## 示例 {#examples}

```typescript
const leftChunks = [
  {
    name: "foo",
    args: '{"a":',
    index: 0
  }
];

const leftAIMessageChunk = new AIMessageChunk({
  content: "",
  tool_call_chunks: leftChunks
});

const rightChunks = [
  {
    name: undefined,
    args: '1}',
    index: 0
  }
];

const rightAIMessageChunk = new AIMessageChunk({
  content: "",
  tool_call_chunks: rightChunks
});

const result = leftAIMessageChunk.concat(rightAIMessageChunk);
// result.tool_call_chunks is equal to:
// [
//   {
//     name: "foo",
//     args: '{"a":1}'
//     index: 0
//   }
// ]
```

上游示例最后几行是说明输出结构的注释：参数片段拼接后的值为 `'{"a":1}'`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L293)
