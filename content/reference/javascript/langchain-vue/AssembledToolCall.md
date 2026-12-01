---
title: AssembledToolCall
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/AssembledToolCall
descriptionZh: 框架绑定用于显示流式工具执行状态与结果的响应式句柄。
status: translated
qualifiedName: @langchain/vue/AssembledToolCall
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/tool-payload.ts#L39
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# AssembledToolCall

> `@langchain/vue` 接口

框架绑定使用的响应式工具调用句柄，例如 `stream.toolCalls`、`useToolCalls` 和 `injectToolCalls`。

`status`、`error` 和 `output` 都是普通值。组装器会在工具事件到达时就地更新这些字段。React、Vue、Svelte 和 Angular 因而可以在每次存储更新时使用快照重新渲染，不需要围绕 Promise 使用 `await`、副作用或 Suspense 边界。客户端 SDK 的 `ClientAssembledToolCall` 则保留基于 Promise 的输出，适合脚本依次读取工具结果。

工具调用进行中或失败后，`output` 为 `null`。成功后，它是解析过的工具返回值；必要时会从 `ToolMessage` 的传输格式中取出原有对象或字符串。

## 签名 {#signature}

```javascript
interface AssembledToolCall
```

## 继承 {#extends}

- `ToolCallBase<TName, TInput>`

## 属性 {#properties}

### `args` {#member-args-0}

`readonly args: TInput`

v1 之前使用的 `input` 别名，与 `ToolCallFromTool` 的 `args` 对应。

### `callId` {#member-callId-1}

`readonly callId: string`

工具调用的标识。

### `error` {#member-error-2}

`readonly error: string | undefined`

工具调用出错时的错误文本，无错误时为 `undefined`。

### `id` {#member-id-3}

`readonly id: string`

v1 之前使用的 `callId` 别名，与消息级工具调用的 `ToolCallWithResult.id` 和 `ToolCall.id` 对应。

### `input` {#member-input-4}

`readonly input: TInput`

解析后的工具输入。

### `name` {#member-name-5}

`readonly name: TName`

工具名称。

### `namespace` {#member-namespace-6}

`readonly namespace: string[]`

工具调用所在的命名空间。

### `output` {#member-output-7}

`readonly output: TOutput | null`

工具成功完成时的解析结果；执行中或失败后为 `null`。

### `status` {#member-status-8}

`readonly status: ToolCallStatus`

工具调用的当前状态。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/tool-payload.ts#L39)。
