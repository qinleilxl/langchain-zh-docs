---
title: SubmissionQueueEntry
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/SubmissionQueueEntry
descriptionZh: 提交队列中的一个排队条目。
status: translated
qualifiedName: @langchain/vue/SubmissionQueueEntry
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/queue-adapter.ts#L15
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# SubmissionQueueEntry

> `@langchain/vue` 接口

提交队列中的一个排队条目。

## 签名 {#signature}

```javascript
interface SubmissionQueueEntry
```

## 属性 {#properties}

### `createdAt` {#member-createdAt-0}

`readonly createdAt: Date`

此项加入队列时的实际时钟时间。

### `id` {#member-id-1}

`readonly id: string`

稳定的标识。入队时生成 UUIDv7；从服务端载入的条目可使用服务端运行 ID。

### `options` {#member-options-2}

`readonly options?: StreamSubmitOptions<StateType>`

原始提交选项，除去策略项；派发队列时会重新设置策略。

### `runId` {#member-runId-3}

`readonly runId?: string`

服务器接受运行后分配的 ID。派发仍在进行时可能不存在。

### `values` {#member-values-4}

`readonly values: Partial<StateType> | null | undefined`

原始提交输入，限定为部分状态结构。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/queue-adapter.ts#L15)。
