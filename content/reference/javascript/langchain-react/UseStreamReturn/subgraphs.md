---
title: "subgraphs"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/subgraphs"
descriptionZh: "根运行中发现的子图。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/subgraphs"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L201"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# subgraphs

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-subgraphs-10)。

根运行中发现的子图。只有观察到以前缀匹配某个命名空间、且层级比它更深的命名空间时，前缀才会被识别为子图。

判断基于生命周期事件流。普通函数节点即使也有带命名空间的事件，例如嵌套状态图示例中的 `orchestrator` 或 `writer`，也不会被收入这里。一旦第一条后代事件到达，已经发现的前缀就会被追溯标记为子图，之后不会降级。

## 签名 {#signature}

```javascript
subgraphs: ReadonlyMap<string, SubgraphDiscoverySnapshot>
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L201)。
