---
title: "AssembledToolCall"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/AssembledToolCall"
descriptionZh: "供 UI 框架绑定使用的响应式工具调用句柄。"
status: "translated"
qualifiedName: "@langchain/react/AssembledToolCall"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/tool-payload.ts#L38"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# AssembledToolCall

> `@langchain/react`

供框架绑定使用的响应式工具调用句柄（`stream.toolCalls`、`useToolCalls`、`injectToolCalls`）。

`status`、`error` 和 `output` 都是普通值。每当收到工具事件，组装器会原地更新这些值。因此 React、Vue、Svelte 和 Angular 可在存储每次更新时按快照重新渲染，无需 `await`、副作用或围绕 Promise 设置 Suspense 边界。相比之下，客户端 SDK 的 `ClientAssembledToolCall` 为按顺序读取工具结果的脚本保留了基于 Promise 的输出。

调用正在运行或已失败时，`output` 为 `null`；成功后将其设为解析过的工具返回值。需要时，会从线路协议的 `ToolMessage` 封装中取出对象和字符串。

## 签名 {#signature}

```javascript
interface AssembledToolCall
```

## 继承自 {#extends}

- `ToolCallBase<TName, TInput>`

## 属性 {#properties}

### `args` {#member-args-0}

类型：`TInput`。

v1 之前的 `input` 别名，与 `ToolCallFromTool` 的 `args` 对应。

### `callId` {#member-callId-1}

类型：`string`。

### `error` {#member-error-2}

类型：`string | undefined`。

### `id` {#member-id-3}

类型：`string`。

v1 之前的 `callId` 别名，对应消息层工具调用的 `ToolCallWithResult.id` 和 `ToolCall.id`。

### `input` {#member-input-4}

类型：`TInput`。

### `name` {#member-name-5}

类型：`TName`。

### `namespace` {#member-namespace-6}

类型：`string[]`。

### `output` {#member-output-7}

类型：`TOutput | null`。

### `status` {#member-status-8}

类型：`ToolCallStatus`。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
