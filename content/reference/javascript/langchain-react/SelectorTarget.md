---
title: "SelectorTarget"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/SelectorTarget"
descriptionZh: "指定选择器 Hook 读取的根作用域、子智能体、子图或命名空间。"
status: "translated"
qualifiedName: "@langchain/react/SelectorTarget"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L74"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# SelectorTarget

> `@langchain/react`

指定选择器 Hook 的目标。可传入以下任意一种值：

- `undefined`：根命名空间，开销较低，由始终启用的根存储提供。
- `SubagentDiscoverySnapshot`：由 `stream.subagents.get(...)` 返回的快照。
- `SubgraphDiscoverySnapshot`：由 `stream.subgraphs.get(...)` 返回的快照。
- 显式的 `{ namespace: string[] }`：指定其他任意命名空间范围。
- 原始的 `string[]`：与对象写法等效的备用形式。

## 签名 {#signature}

```javascript
SelectorTarget: undefined | null | readonly string[] | __type | SubagentDiscoverySnapshot | SubgraphDiscoverySnapshot
```
