---
title: ToolEvent
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/ToolEvent
descriptionZh: 无界面工具的生命周期事件，可用于区分执行开始、成功和失败。
status: translated
qualifiedName: @langchain/vue/ToolEvent
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L72
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# ToolEvent

> `@langchain/vue` 接口

无界面工具的生命周期事件，可用于区分执行开始、成功和失败。

## 签名 {#signature}

```javascript
interface ToolEvent
```

## 属性 {#properties}

### `args` {#member-args-0}

`args: unknown`

传给工具的参数。

### `duration` {#member-duration-1}

`duration?: number`

执行耗时，单位为毫秒；事件未提供时可省略。

### `error` {#member-error-2}

`error?: Error`

工具执行失败时的错误对象。

### `name` {#member-name-3}

`name: string`

工具名称。

### `phase` {#member-phase-4}

`phase: "start" | "success" | "error"`

工具所处阶段：开始、成功或出错。

### `result` {#member-result-5}

`result?: unknown`

工具成功时返回的结果，可省略。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L72)。
