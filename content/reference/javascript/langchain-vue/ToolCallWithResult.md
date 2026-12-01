---
title: ToolCallWithResult
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/ToolCallWithResult
descriptionZh: 将工具调用与其结果对应起来，便于在界面上同时展示工具调用和输出。
status: translated
qualifiedName: @langchain/vue/ToolCallWithResult
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/types.messages.ts#L315
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# ToolCallWithResult

> `@langchain/vue` 类型别名

将工具调用与其结果对应起来，便于在界面上同时展示工具调用和输出。

## 签名 {#signature}

```javascript
ToolCallWithResult
```

类型参数为 `ToolCall`、`TToolMessage` 和 `TAIMessage`。后两者分别默认为 SDK 的普通 `ToolMessage` 和 `AIMessage<ToolCall>`。

## 属性 {#properties}

### `aiMessage` {#member-aiMessage-0}

`aiMessage: TAIMessage`

发起工具调用的 AI 消息。

### `call` {#member-call-1}

`call: ToolCall`

该 AI 消息中的工具调用。

### `id` {#member-id-2}

`id: string`

调用的唯一标识。优先使用工具调用自己的 ID；没有时由 `aiMessage.id` 和索引生成。

### `index` {#member-index-3}

`index: number`

在 AI 消息的 `tool_calls` 数组中，此调用所在的位置。

### `result` {#member-result-4}

`result: TToolMessage | undefined`

工具执行结果消息。工具仍在执行或未收到结果时为 `undefined`。

### `state` {#member-state-5}

`state: ToolCallState`

当前的生命周期状态：`pending` 表示还没有结果，`completed` 表示结果为成功，`error` 表示结果为错误。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/types.messages.ts#L315)。
