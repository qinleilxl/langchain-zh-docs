---
title: disconnect
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/disconnect
descriptionZh: 断开客户端连接，但不取消服务器上的运行。
status: translated
qualifiedName: @langchain/vue/UseStreamReturn.disconnect
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L263
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# disconnect

> `UseStreamReturn` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

断开客户端连接，但不取消服务器上的运行。等同于调用 [`stop`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/stop) 时传入 `{ cancel: false }`。

## 签名 {#signature}

```javascript
disconnect(): Promise<void>
```

## 返回值 {#returns}

返回 `Promise<void>`。

返回 [UseStreamReturn 的成员列表](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn#member-disconnect-0)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L263)。
