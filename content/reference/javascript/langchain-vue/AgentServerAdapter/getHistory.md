---
title: getHistory
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter/getHistory
descriptionZh: 读取已绑定线程的一段检查点历史。
status: translated
qualifiedName: @langchain/vue/AgentServerAdapter.getHistory
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L131-L138
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# getHistory

> `AgentServerAdapter` 的方法，由 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue) 导出。

读取已绑定线程的一段检查点历史，供界面的分支和时间回溯功能使用。此方法可省略。省略后，这些界面操作不会执行任何操作，也不会报错。

## 签名 {#signature}

```typescript
getHistory?<StateType = unknown>(options?: {
  limit?: number;
}): Promise<
  Array<{
    values: StateType;
    checkpoint?: { checkpoint_id?: string } | null;
  }>
>
```

## 类型参数 {#type-parameters}

`StateType` 表示历史记录中状态值的类型，默认是 `unknown`。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `options` | `{ limit?: number }` | 否 | 可用 `limit` 限制返回的历史记录数量。 |

## 返回值 {#returns}

返回一个 `Promise`，兑现值为历史记录数组。每条记录包含 `values`，还可以包含 `checkpoint`。

返回 [AgentServerAdapter 的成员列表](https://reference.langchain.com/javascript/langchain-vue/AgentServerAdapter#member-getHistory-2)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L131-L138)。
