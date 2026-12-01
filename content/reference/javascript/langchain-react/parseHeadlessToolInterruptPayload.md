---
title: "parseHeadlessToolInterruptPayload"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/parseHeadlessToolInterruptPayload"
descriptionZh: "解析并归一化来自 JavaScript 或 Python 的工具中断负载。"
status: "translated"
qualifiedName: "@langchain/react/parseHeadlessToolInterruptPayload"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L24"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# parseHeadlessToolInterruptPayload

> `@langchain/react`

解析图发出的无界面工具中断 `value`，接受 `toolCall`（LangChain JS）和 `tool_call`（Python 或使用下划线命名的 JSON）两种格式。有效的结果统一使用 `toolCall`，无效的负载返回 `null`。

## 签名 {#signature}

```javascript
parseHeadlessToolInterruptPayload(value: unknown): HeadlessToolInterrupt | null
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="value"></span>`value` | `unknown` | 是 | 待归一化的图中断负载。 |

## 返回值 {#returns}

`HeadlessToolInterrupt | null`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L24)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
