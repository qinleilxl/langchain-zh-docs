---
title: close
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/ThreadStream/close
descriptionZh: 关闭线程流并释放订阅和媒体资源。
status: translated
qualifiedName: @langchain/vue/ThreadStream.close
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1689
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# close

> `ThreadStream` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

关闭线程流及底层传输，同时停止生命周期监听、移除监听器并结束订阅。关闭时也会撤销已创建的媒体对象 URL。重复调用不会再次关闭。

## 签名 {#signature}

```typescript
async close(): Promise<void>
```

## 返回值 {#returns}

传输关闭后，返回的 `Promise<void>` 完成。

返回 [ThreadStream 的成员列表](https://reference.langchain.com/javascript/langchain-vue/ThreadStream#member-close-0)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1689)。
