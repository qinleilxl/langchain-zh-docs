---
title: clear
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/UseSubmissionQueueReturn/clear
descriptionZh: 清空尚在排队的全部提交。
status: translated
qualifiedName: @langchain/vue/UseSubmissionQueueReturn.clear
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L514
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# clear

> `UseSubmissionQueueReturn` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

清空尚在排队的全部提交。使用服务端队列时，也会在服务端取消对应的排队运行。

## 签名 {#signature}

```javascript
clear(): Promise<void>
```

## 返回值 {#returns}

返回 `Promise<void>`。

补充源码：[`submit-coordinator.ts`](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/submit-coordinator.ts#L801-L807)。

返回 [UseSubmissionQueueReturn 的成员列表](https://reference.langchain.com/javascript/langchain-vue/UseSubmissionQueueReturn#member-clear-1)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L514)。
