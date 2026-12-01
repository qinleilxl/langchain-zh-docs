---
title: "values"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/values"
descriptionZh: "根命名空间最近收到的 `values` 通道快照，反映服务端在每个超步之后看到的线程状态。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/values"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L88"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# values

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-values-14)。

根命名空间最近收到的 `values` 通道快照，反映服务端在每个超步之后看到的线程状态。它随根 `values` 事件更新，不随词元级增量变化。直接渲染 `values.messages` 会一次呈现完整的一轮消息；逐词元渲染应使用 `messages` 或 `useMessages`。此字段等价于 `useValues(stream)`。

## 签名 {#signature}

```javascript
values: StateType
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L88)。
