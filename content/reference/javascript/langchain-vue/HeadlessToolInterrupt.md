---
title: HeadlessToolInterrupt
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/HeadlessToolInterrupt
descriptionZh: 由 LangChain 仅提供模式的 tool({ ... }) 重载发出的无界面工具中断载荷。
status: translated
qualifiedName: @langchain/vue/HeadlessToolInterrupt
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L11
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# HeadlessToolInterrupt

> `@langchain/vue` 接口

由 LangChain 仅提供模式的 `tool({ ... })` 重载发出的无界面工具中断载荷。

服务器可能将嵌套工具调用序列化为 JavaScript 的 `toolCall` 或 Python 的 `tool_call`。读取字段前，可使用 `parseHeadlessToolInterruptPayload` 将两种结构归一化。

## 签名 {#signature}

```javascript
interface HeadlessToolInterrupt
```

## 属性 {#properties}

### `toolCall` {#member-toolCall-0}

`toolCall: { id: string | undefined; name: string; args: unknown }`

需要在客户端处理的工具调用，包括标识、名称和参数。

### `type` {#member-type-1}

`type: "tool"`

载荷类别固定为 `"tool"`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L11)。
