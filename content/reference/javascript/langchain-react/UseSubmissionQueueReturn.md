---
title: "UseSubmissionQueueReturn"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn"
descriptionZh: "服务端提交队列的响应式句柄。"
status: "translated"
qualifiedName: "@langchain/react/UseSubmissionQueueReturn"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L562"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# UseSubmissionQueueReturn

> `@langchain/react`

服务端提交队列的响应式句柄。

在另一个运行仍在执行时，调用 `submit()` 并传入 `multitaskStrategy: "enqueue"`，队列就会增加条目。对于同一快照，返回对象保持稳定，因此可直接用 `entries` 渲染以 `<Fragment key={e.id}>` 为条目的列表，无需额外做记忆化处理。

## 签名 {#signature}

```javascript
interface UseSubmissionQueueReturn
```

## 属性 {#properties}

### `entries` {#member-entries-0}

类型：`SubmissionQueueSnapshot<StateType>`。

### `size` {#member-size-1}

类型：`number`。

## 方法 {#methods}

### [`cancel()`](https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn/cancel) {#member-cancel-0}

返回类型：`Promise<boolean>`。

### [`clear()`](https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn/clear) {#member-clear-1}

返回类型：`Promise<void>`。
