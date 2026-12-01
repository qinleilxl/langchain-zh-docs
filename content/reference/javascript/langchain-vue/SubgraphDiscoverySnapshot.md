---
title: SubgraphDiscoverySnapshot
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/SubgraphDiscoverySnapshot
descriptionZh: 线程内正在运行的子图的轻量发现记录。
status: translated
qualifiedName: @langchain/vue/SubgraphDiscoverySnapshot
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/subgraphs.ts#L54
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# SubgraphDiscoverySnapshot

> `@langchain/vue` 接口

线程内正在运行的子图的轻量发现记录。

## 签名 {#signature}

```javascript
interface SubgraphDiscoverySnapshot
```

## 属性 {#properties}

### `completedAt` {#member-completedAt-0}

`readonly completedAt: Date | null`

子图运行结束的时间；若尚未结束则为 `null`。

### `id` {#member-id-1}

`readonly id: string`

子图调用的标识。

### `namespace` {#member-namespace-2}

`readonly namespace: readonly string[]`

子图调用的命名空间。

### `nodeName` {#member-nodeName-3}

`readonly nodeName: string`

产生这次子图调用的图节点名称，从命名空间的最后一段解析。LangGraph 为每次节点调用分配形如 `<node_name>:<uuid>` 的检查点命名空间。此字段是其中的 `<node_name>`，因此可直接按 `addNode(name, …)` 中的节点名查找，不必自行解析。

### `startedAt` {#member-startedAt-4}

`readonly startedAt: Date`

子图调用开始的时间。

### `status` {#member-status-5}

`readonly status: "running" | "complete" | "error"`

子图调用当前的运行、完成或错误状态。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/subgraphs.ts#L54)。
