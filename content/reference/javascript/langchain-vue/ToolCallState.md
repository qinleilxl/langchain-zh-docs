---
title: ToolCallState
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/ToolCallState
descriptionZh: 工具调用的生命周期状态。
status: translated
qualifiedName: @langchain/vue/ToolCallState
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/types.messages.ts#L305
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# ToolCallState

> `@langchain/vue` 类型别名

工具调用的生命周期状态。

- `pending`：已收到工具调用，正在等待结果。
- `completed`：工具执行成功。
- `error`：工具执行失败（`result.status === "error"`）。

## 签名 {#signature}

```javascript
ToolCallState: "pending" | "completed" | "error"
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/types.messages.ts#L305)。
