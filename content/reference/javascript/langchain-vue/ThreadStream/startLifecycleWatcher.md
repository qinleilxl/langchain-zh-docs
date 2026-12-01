---
title: startLifecycleWatcher
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/ThreadStream/startLifecycleWatcher
descriptionZh: 开始监听所有命名空间的生命周期事件。
status: translated
qualifiedName: @langchain/vue/ThreadStream.startLifecycleWatcher
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1518
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# startLifecycleWatcher

> `ThreadStream` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

这是启动生命周期监听器的公开入口，重复调用不会重复启动。

通常由 [`submitRun`](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/submitRun) 或 [`respondInput`](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/respondInput) 按需启动。对于客户端新建的线程，如果在服务器保存线程记录之前打开 SSE 流，会收到 HTTP 404。若已知服务端存在该线程，例如 `StreamController.hydrate` 正在加载现有线程，也可以提前启动。

监听器使用通配筛选条件订阅所有命名空间的生命周期事件。它能接收任意嵌套深度的子智能体生命周期事件，而根内容订阅只监听到 `depth: 1`。因此，加载历史线程时也能发现子智能体。

再次调用时会复用尚在进行的启动 Promise。

## 签名 {#signature}

```typescript
startLifecycleWatcher(): void
```

## 返回值 {#returns}

`void`。

返回 [ThreadStream 的成员列表](https://reference.langchain.com/javascript/langchain-vue/ThreadStream#member-startLifecycleWatcher-4)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1518)。
