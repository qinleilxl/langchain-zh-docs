---
title: "toJSON"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/toJSON
descriptionZh: 将图转换为可序列化为 JSON 的对象。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph/toJSON"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L65
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# toJSON

> `@langchain/core/runnables/graph` 方法。自 v1.4 起提供。

将图转换为可序列化为 JSON 的对象。

结果包含节点和边。UUID 节点 ID 转换为节点顺序中的数字索引，其他 ID 保持不变。边的端点使用转换后的 ID；节点的元数据以及边的 `data`、`conditional` 在有值时保留。

## 签名 {#signature}

```typescript
toJSON(): Record<string, any>
```

## 返回值 {#returns}

`Record<string, any>`。可序列化的 JavaScript 对象，并非 JSON 字符串。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L65)
