---
title: "ToolCallState"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/ToolCallState"
descriptionZh: "表示工具调用处于等待、完成或错误状态。"
status: "translated"
qualifiedName: "@langchain/react/ToolCallState"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/types.messages.ts#L260"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# ToolCallState

> `@langchain/react`

工具调用的生命周期状态。

- `pending`：已收到工具调用，正在等待结果。
- `completed`：工具已成功完成执行。
- `error`：工具执行失败（`result.status === "error"`）。

## 签名 {#signature}

```javascript
ToolCallState: "pending" | "completed" | "error"
```

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
