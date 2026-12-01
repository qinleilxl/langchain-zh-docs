---
title: "threadId"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/threadId"
descriptionZh: "覆盖本次提交使用的线程 ID。"
status: "translated"
qualifiedName: "@langchain/react/StreamSubmitOptions/threadId"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L496"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# threadId

所属类型：[`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions#member-threadId-7)。

覆盖本次提交使用的线程 ID。控制器会先重新绑定再派发运行；之后的提交继续使用新 ID，直至 Hook 的 `threadId` 属性改变。适用于无需卸载组件即可开启新会话的界面。

## 签名 {#signature}

```javascript
threadId: string | null
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L496)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
