---
title: "ToolEvent"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/ToolEvent"
descriptionZh: "表示工具执行开始、成功或失败时发出的事件。"
status: "translated"
qualifiedName: "@langchain/react/ToolEvent"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L33"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# ToolEvent

> `@langchain/react`

表示工具执行开始、成功或失败时发出的事件。

## 签名 {#signature}

```javascript
interface ToolEvent
```

## 属性 {#properties}

### `args` {#member-args-0}

类型：`unknown`。

### `duration` {#member-duration-1}

类型：`number`。

### `error` {#member-error-2}

类型：`Error`。

### `name` {#member-name-3}

类型：`string`。

### `phase` {#member-phase-4}

类型：`"error" | "start" | "success"`。

### `result` {#member-result-5}

类型：`unknown`。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
