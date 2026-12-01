---
title: stop
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/stop
descriptionZh: 停止当前线程上的活动运行。
status: translated
qualifiedName: @langchain/vue/UseStreamReturn.stop
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L258
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# stop

> `UseStreamReturn` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

停止当前线程上的活动运行。默认在服务器上取消运行并断开客户端连接。如果只是准备随后重新接入该运行，可传入 `{ cancel: false }`，或改用 [`disconnect`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/disconnect)。调用后，`isLoading` 立即变为 `false`，现有 `values` 和 `messages` 仍会保留。

## 签名 {#signature}

```javascript
stop(options?: StreamStopOptions): Promise<void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `options` | [`StreamStopOptions`](https://reference.langchain.com/javascript/langchain-vue/StreamStopOptions) | 否 | 设置 `cancel: false` 时，仅断开客户端连接。 |

## 返回值 {#returns}

返回 `Promise<void>`。

返回 [UseStreamReturn 的成员列表](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn#member-stop-4)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L258)。
