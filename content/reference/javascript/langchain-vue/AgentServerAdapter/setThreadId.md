---
title: setThreadId
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/setThreadId
descriptionZh: 将传输重新绑定到另一个线程。
status: translated
qualifiedName: @langchain/vue/AgentServerAdapter.setThreadId
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L51
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# setThreadId

> `AgentServerAdapter` 的方法，由 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue) 导出。

将传输重新绑定到另一个线程。

框架通过 `client.threads.stream(threadId, { transport })` 绑定或重新绑定活动线程时，会调用已实现的此方法。例如，控制器初始为 `threadId: null` 时，第一次调用 `submit()` 要等到线程创建后才取得 ID。实现此方法后，只需创建一次适配器（创建时可以不指定 `threadId`），知道 ID 后即可继续使用同一实例，不必销毁并重新创建自定义传输。

此方法可省略。如果适配器在构造时就固定了 `threadId`，省略此方法后，每次调用传入的 `threadId` 仍会被忽略，与以往的行为相同。

## 签名 {#signature}

```typescript
setThreadId?(threadId: string): void
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `threadId` | `string` | 是 | 要绑定的线程 ID。 |

## 返回值 {#returns}

`void`。

返回 [AgentServerAdapter 的成员列表](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter#member-setThreadId-7)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L51)。
