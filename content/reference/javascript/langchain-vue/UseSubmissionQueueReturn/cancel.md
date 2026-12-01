---
title: cancel
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/UseSubmissionQueueReturn/cancel
descriptionZh: 按条目 ID 取消一个尚在排队的请求。
status: translated
qualifiedName: @langchain/vue/UseSubmissionQueueReturn.cancel
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L513
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# cancel

> `UseSubmissionQueueReturn` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

按条目 ID 取消一个尚在排队的请求。适用于客户端队列和服务端队列。

## 签名 {#signature}

```javascript
cancel(id: string): Promise<boolean>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 是 | 要取消的队列条目的 ID。 |

## 返回值 {#returns}

返回 `Promise<boolean>`。找到并取消条目时结果为 `true`；未找到、已取消或已经开始执行时为 `false`。

补充源码：[`queue-adapter.ts`](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/queue-adapter.ts#L76-L81)。

返回 [UseSubmissionQueueReturn 的成员列表](https://reference.langchain.com/javascript/langchain-vue/UseSubmissionQueueReturn#member-cancel-0)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L513)。
