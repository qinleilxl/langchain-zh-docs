---
title: SubgraphDiscoverySnapshot
kind: interface
source: https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot
descriptionZh: 代表在线程中发现的一次子图运行。
status: translated
qualifiedName: @langchain/react/SubgraphDiscoverySnapshot
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/subgraphs.ts#L54
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# SubgraphDiscoverySnapshot

> `@langchain/react`

轻量级的只读记录，用于描述在线程内发现的子图运行。

## 签名 {#signature}

```javascript
interface SubgraphDiscoverySnapshot
```

## 属性 {#properties}

- <span id="member-completedAt-0"></span>`completedAt: Date | null`：完成时间；尚未完成时为 `null`。
- <span id="member-id-1"></span>`id: string`：子图调用的标识。
- <span id="member-namespace-2"></span>`namespace: readonly string[]`：该次调用的命名空间。
- <span id="member-nodeName-3"></span>`nodeName: string`：发起子图调用的图节点名。从命名空间最后一节 `<node_name>:<uuid>` 中提取，可直接用 `addNode(name, …)` 中的名称查找。
- <span id="member-startedAt-4"></span>`startedAt: Date`：启动时间。
- <span id="member-status-5"></span>`status: "running" | "complete" | "error"`：运行状态。
