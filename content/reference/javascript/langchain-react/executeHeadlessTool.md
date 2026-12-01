---
title: "executeHeadlessTool"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/executeHeadlessTool"
descriptionZh: "执行一个客户端工具实现，并通过回调报告执行事件。"
status: "translated"
qualifiedName: "@langchain/react/executeHeadlessTool"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L110"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# executeHeadlessTool

> `@langchain/react`

以给定参数执行客户端工具，并在开始、成功或失败时通知 `onTool`。成功时返回形如 `{ success: true, result: Output }` 的对象，失败时将异常归一为 `Error`，返回 `{ success: false, error: Error }`。

## 签名 {#signature}

```javascript
executeHeadlessTool<Args = unknown, Output = unknown>(implementation: HeadlessToolImplementation<Args, Output>, args: Args, onTool?: OnToolCallback): Promise<__type | __type>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="implementation"></span>`implementation` | `HeadlessToolImplementation<Args, Output>` | 是 | 待执行的客户端工具实现。 |
| <span id="args"></span>`args` | `Args` | 是 | 传给该工具实现的参数。 |
| <span id="onTool"></span>`onTool` | `OnToolCallback` | 否 | 可选的工具生命周期事件回调。 |

## 返回值 {#returns}

`Promise<{ success: true; result: Output } | { success: false; error: Error }>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L110)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
