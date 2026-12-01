---
title: SubmissionQueueEntry
kind: interface
source: https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry
descriptionZh: 描述提交队列中的一个条目。
status: translated
qualifiedName: @langchain/react/SubmissionQueueEntry
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/queue-adapter.ts#L15
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# SubmissionQueueEntry

> `@langchain/react`

提交队列中的一个条目，所有字段均为只读。

## 签名 {#signature}

```javascript
interface SubmissionQueueEntry
```

## 属性 {#properties}

- <span id="member-createdAt-0"></span>`createdAt: Date`：入队时的实际时间。
- <span id="member-id-1"></span>`id: string`：入队时生成的稳定 UUID v7；从服务端恢复的条目则使用服务端运行 ID。
- <span id="member-options-2"></span>`options?: StreamSubmitOptions<StateType>`：原始提交选项；队列出队时会重置提交策略。
- <span id="member-runId-3"></span>`runId?: string`：服务端接受提交后分配的运行 ID。提交还在发送时可能没有此值。
- <span id="member-values-4"></span>`values: Partial<StateType> | null | undefined`：原始的部分状态输入。
