---
title: useSubmissionQueue
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useSubmissionQueue
descriptionZh: 读取当前流的提交队列，并取得管理排队提交的方法。
status: translated
qualifiedName: @langchain/vue/useSubmissionQueue
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L517
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useSubmissionQueue

> `@langchain/vue` 函数

读取当前流的提交队列，并取得管理排队提交的方法。

## 签名 {#signature}

```javascript
useSubmissionQueue<StateType extends object>(stream: StreamHandle<StateType>): UseSubmissionQueueReturn<StateType>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `StreamHandle<StateType>` | 是 |  |

## 返回值 {#returns}

`UseSubmissionQueueReturn<StateType>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L517)
