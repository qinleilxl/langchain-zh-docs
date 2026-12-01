---
title: "subgraphsByNode"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/subgraphsByNode"
descriptionZh: "以产生子图的图节点名称为键的映射，例如 `addNode(\"visualizer_0\", …)` 中的名称。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/subgraphsByNode"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L209"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# subgraphsByNode

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-subgraphsByNode-11)。

以产生子图的图节点名称为键的映射，例如 `addNode("visualizer_0", …)` 中的名称。每个键对应一个按插入顺序排列的数组，因为并行分支和循环可能多次调用同一节点。此映射与 `subgraphs` 同步更新。

## 签名 {#signature}

```javascript
subgraphsByNode: ReadonlyMap<string, readonly SubgraphDiscoverySnapshot[]>
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L209)。
