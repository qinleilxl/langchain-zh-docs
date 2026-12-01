---
title: "getHistory"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter/getHistory"
descriptionZh: "获取已绑定线程的一段检查点历史记录，供分支或回溯界面使用。"
status: "translated"
qualifiedName: "@langchain/react/AgentServerAdapter/getHistory"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L131"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# getHistory

所属类型：[`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter#member-getHistory-2)。

获取已绑定线程的一段检查点历史记录，供分支或回溯界面使用。可选的 `options.limit` 限制返回条目数。返回数组中的每项包含 `values: StateType`，并可附带含 `checkpoint_id` 的 `checkpoint`。未实现此可选方法时，依赖它的界面操作不会执行，也不会报错。

## 签名 {#signature}

```javascript
getHistory<StateType = unknown>(options?: __type): Promise<__type[]>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="options"></span>`options` | `{ limit?: number }` | 否 | 可选的历史读取设置；`limit` 限制返回的检查点条目数。 |

## 返回值 {#returns}

`Promise<__type[]>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/transport.ts#L131)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
