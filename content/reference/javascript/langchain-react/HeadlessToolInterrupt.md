---
title: "HeadlessToolInterrupt"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/HeadlessToolInterrupt"
descriptionZh: "仅有模式定义的 LangChain 工具触发的中断负载。"
status: "translated"
qualifiedName: "@langchain/react/HeadlessToolInterrupt"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L11"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# HeadlessToolInterrupt

> `@langchain/react`

这是 LangChain 只提供模式、未实现处理函数的 `tool({ ... })` 重载发出的无界面工具中断负载。

服务端可能将内嵌调用序列化为 `toolCall`（JavaScript）或 `tool_call`（Python）。读取字段前，使用 [`parseHeadlessToolInterruptPayload`](https://reference.langchain.com/javascript/langchain-react/parseHeadlessToolInterruptPayload) 将两种格式归一。

## 签名 {#signature}

```javascript
interface HeadlessToolInterrupt
```

## 属性 {#properties}

### `toolCall` {#member-toolCall-0}

类型：`{ id: string | undefined; name: string; args: unknown }`。

归一后的工具调用，包含工具的 `name: string`、`args: unknown` 和 `id: string | undefined`。

### `type` {#member-type-1}

类型：`"tool"`。

固定为 `"tool"`，标记这是工具中断。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L11)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
