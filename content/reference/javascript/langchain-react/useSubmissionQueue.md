---
title: "useSubmissionQueue"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useSubmissionQueue"
descriptionZh: "订阅服务端提交队列，并提供取消队列条目和清空队列的操作。"
status: "translated"
qualifiedName: "@langchain/react/useSubmissionQueue"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L571"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useSubmissionQueue

> `@langchain/react`

订阅服务端提交队列，并提供取消队列条目和清空队列的操作。

## 相关指南 {#related-docs}

- [消息队列](https://docs.langchain.com/oss/javascript/langchain/frontend/message-queues)

## 签名 {#signature}

```javascript
useSubmissionQueue<StateType extends object>(stream: StreamHandle<StateType>): UseSubmissionQueueReturn<StateType>
```


固定版本源码另有以下重载：

```typescript
export function useSubmissionQueue(stream: AnyStream): UseSubmissionQueueReturn;
```

## 参数 {#parameters}

### `stream` {#stream}

类型：`StreamHandle<StateType>`。必填。

## 返回值 {#returns}

`UseSubmissionQueueReturn<StateType>`
