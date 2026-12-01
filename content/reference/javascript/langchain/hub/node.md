---
source: https://reference.langchain.com/javascript/langchain/hub/node
title: hub/node
kind: module
status: translated
version: 1.6.6
sourceDate: 2026-11-15
since: 1.1
qualifiedName: "langchain/hub/node"
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/hub/node.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
descriptionZh: 供 Node.js 使用的 LangSmith Hub 模块，提供提示词的拉取和推送功能。
---

供 Node.js 使用的 LangSmith Hub 模块，提供提示词的拉取和推送功能。

## 导入 {#signature}

```typescript
import { ... } from "langchain/hub/node";
```

将示例中的 `...` 替换为要导入的标识符。

## 函数 {#functions}

### [`inferModelProviderFromNamespace`](https://reference.langchain.com/javascript/langchain/hub/node/inferModelProviderFromNamespace) {#member-inferModelProviderFromNamespace-0}

返回类型：`string | undefined`。

从 ID 的命名空间推断 `modelProvider`，以免 `className` 冲突。对于 LangChain 以外的包，从命名空间提取提供商名称。例如，`["langchain", "chat_models", "vertexai", "ChatVertexAI"]` 对应 `"google-vertexai"`，`["langchain_deepseek", "chat_models", "ChatDeepSeek"]` 对应 `"deepseek"`。

### [`pull`](https://reference.langchain.com/javascript/langchain/hub/node/pull) {#member-pull-1}

返回类型：`Promise<T>`。

从 Hub 拉取提示词。

### [`push`](https://reference.langchain.com/javascript/langchain/hub/node/push) {#member-push-2}

返回类型：`Promise<string>`。

向 Hub 推送提示词。如果指定的仓库不存在，就会创建该仓库。
