---
title: "threadId"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/threadId"
descriptionZh: "控制器当前绑定的线程 ID。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/threadId"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L176"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# threadId

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-threadId-12)。

控制器当前绑定的线程 ID。首次提交创建或选择线程前，它为 `null`；如果显式传入了 `threadId`，则在相应线程恢复状态后可读取该 ID。

## 签名 {#signature}

```javascript
threadId: string | null
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L176)。
