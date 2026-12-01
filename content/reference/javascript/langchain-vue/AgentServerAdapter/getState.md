---
title: getState
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/getState
descriptionZh: 读取已绑定线程最近一次记录在检查点中的状态。
status: translated
qualifiedName: @langchain/vue/AgentServerAdapter.getState
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L118-L125
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# getState

> `AgentServerAdapter` 的方法，由 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue) 导出。

通过 `GET /threads/:threadId/state` 或适配器提供的替代实现，读取已绑定线程最近一次记录在检查点中的状态。如果适配器没有实现此方法，`StreamController.hydrate` 会改用 `client.threads.getState()`。

## 签名 {#signature}

```typescript
getState?<StateType = unknown>(): Promise<{
  values: StateType;
  next?: unknown;
  tasks?: unknown;
  metadata?: unknown;
  checkpoint?: { checkpoint_id?: string } | null;
  parent_checkpoint?: { checkpoint_id?: string } | null;
} | null>
```

## 类型参数 {#type-parameters}

`StateType` 表示状态值的类型，默认是 `unknown`。

## 返回值 {#returns}

返回一个 `Promise`，兑现值为线程状态或 `null`。线程状态包含 `values`，还可以包含 `next`、`tasks`、`metadata`、`checkpoint` 和 `parent_checkpoint`。

返回 [AgentServerAdapter 的成员列表](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter#member-getState-3)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L118-L125)。
