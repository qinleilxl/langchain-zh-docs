---
title: SubmissionQueueSnapshot
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/SubmissionQueueSnapshot
descriptionZh: 提交队列的只读快照。
status: translated
qualifiedName: @langchain/vue/SubmissionQueueSnapshot
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/queue-adapter.ts#L34
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# SubmissionQueueSnapshot

> `@langchain/vue` 类型别名

提交队列的只读快照。队列存储会直接交出这一快照，使用方不得修改数组。

## 签名 {#signature}

```javascript
SubmissionQueueSnapshot: ReadonlyArray<SubmissionQueueEntry<StateType>>
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/queue-adapter.ts#L34)。
