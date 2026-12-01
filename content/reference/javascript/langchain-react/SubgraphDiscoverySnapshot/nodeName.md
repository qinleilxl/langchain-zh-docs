---
title: "nodeName"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/nodeName"
descriptionZh: "发起这次子图调用的图节点名。"
status: "translated"
qualifiedName: "@langchain/react/SubgraphDiscoverySnapshot/nodeName"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/subgraphs.ts#L65"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# nodeName

所属类型：[`SubgraphDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot#member-nodeName-3)。

发起这次子图调用的图节点名。LangGraph 将节点调用的检查点命名空间编码为 `<node_name>:<uuid>`；该字段提取最后一段的 `<node_name>`，所以可以直接用 `addNode(name, …)` 中使用的名称来查找，无需自己解析命名空间。

## 签名 {#signature}

```javascript
nodeName: string
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/subgraphs.ts#L65)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
