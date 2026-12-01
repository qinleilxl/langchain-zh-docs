---
title: stores
kind: module
source: https://reference.langchain.com/javascript/langchain-core/stores
descriptionZh: "键值存储的抽象接口及内存实现。"
status: translated
qualifiedName: "@langchain/core/stores"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/stores.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

可以使用 `InMemoryStore` 保存进程内的键值对，也可以按 `BaseStore` 接口接入其他后端。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/stores";
```

## 类 {#classes}

### [`BaseStore`](https://reference.langchain.com/javascript/langchain-core/stores/BaseStore) {#member-BaseStore-0}

键值存储的抽象接口。

### [`InMemoryStore`](https://reference.langchain.com/javascript/langchain-core/stores/InMemoryStore) {#member-InMemoryStore-1}

使用字典在内存中保存键值对的 `BaseStore` 实现。
