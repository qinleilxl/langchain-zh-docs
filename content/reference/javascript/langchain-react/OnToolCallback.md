---
title: "OnToolCallback"
kind: "alias"
source: "https://reference.langchain.com/javascript/langchain-react/OnToolCallback"
descriptionZh: "无界面工具执行生命周期事件的回调类型。"
status: "translated"
qualifiedName: "@langchain/react/OnToolCallback"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L81"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# OnToolCallback

> `@langchain/react`

每次收到 [`ToolEvent`](https://reference.langchain.com/javascript/langchain-react/ToolEvent) 时调用的回调，不返回值。事件的 `phase` 表示开始、成功或出错。

## 签名 {#signature}

```javascript
OnToolCallback: (event: ToolEvent) => void
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L81)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
