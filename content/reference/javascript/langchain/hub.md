---
source: https://reference.langchain.com/javascript/langchain/hub
title: hub
kind: module
status: translated
version: 1.6.6
sourceDate: 2026-11-15
since: 1.1
qualifiedName: "langchain/hub"
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/hub/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
descriptionZh: 从 LangSmith Hub 拉取提示词，或将提示词推送到 Hub。
---

从 LangSmith Hub 拉取提示词，或将提示词推送到 Hub。

## 导入 {#signature}

```typescript
import { ... } from "langchain/hub";
```

将示例中的 `...` 替换为要导入的标识符。

## 函数 {#functions}

### [`pull`](https://reference.langchain.com/javascript/langchain/hub/pull) {#member-pull-0}

返回类型：`Promise<T>`。

从 Hub 拉取提示词。

### [`push`](https://reference.langchain.com/javascript/langchain/hub/push) {#member-push-1}

返回类型：`Promise<string>`。

向 Hub 推送提示词。如果指定的仓库不存在，就会创建该仓库。
