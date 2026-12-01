---
title: onError
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/ThreadStream/onError
descriptionZh: 注册线程流错误的监听器。
status: translated
qualifiedName: @langchain/vue/ThreadStream.onError
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1448
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# onError

> `ThreadStream` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

注册线程流错误的监听器。例如，服务器主动发来错误帧，或底层传输不再尝试重连时，会通知该监听器。

## 签名 {#signature}

```javascript
onError(listener: (error: Error) => void): () => void
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `listener` | `(error: Error) => void` | 是 | 收到线程流错误时调用的函数。 |

## 返回值 {#returns}

返回用于取消监听的函数 `() => void`。

返回 [ThreadStream 的成员列表](https://reference.langchain.com/javascript/langchain-vue/ThreadStream#member-onError-1)。

## 相关类型 {#related-types}

[`Error`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1448)。
