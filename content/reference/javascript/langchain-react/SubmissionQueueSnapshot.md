---
title: "SubmissionQueueSnapshot"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/SubmissionQueueSnapshot"
descriptionZh: "以只读数组形式表示提交队列的快照。"
status: "translated"
qualifiedName: "@langchain/react/SubmissionQueueSnapshot"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/queue-adapter.ts#L21"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# SubmissionQueueSnapshot

> `@langchain/react`

提交队列的只读快照。队列存储会直接交出此数组，使用者不得修改它。

## 签名 {#signature}

```javascript
SubmissionQueueSnapshot: ReadonlyArray<SubmissionQueueEntry<StateType>>
```

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
