---
title: deserializeStoredGeneration
kind: function
source: https://reference.langchain.com/javascript/langchain-core/caches/deserializeStoredGeneration
descriptionZh: "从缓存记录恢复生成文本和可选的聊天消息。"
status: translated
qualifiedName: "@langchain/core/caches/deserializeStoredGeneration"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/caches/index.ts#L9
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# deserializeStoredGeneration

> `@langchain/core/caches` 函数。上游参考页标注为自 v1.4 起提供。

恢复缓存中保存的模型生成结果。如果记录含有消息，则把该字段转换回聊天消息对象。

## 签名 {#signature}

```typescript
function deserializeStoredGeneration(
  storedGeneration: StoredGeneration
): { text: string; message: BaseMessage } | { text: string }
```

上游生成的参考页将两个对象分支显示为 `__type | __type`。此处按固定版本源码列出对象结构。

## 参数 {#parameters}

- `storedGeneration`（`StoredGeneration`）：必填。模型生成结果的存储记录。

## 返回值 {#returns}

含有 `text` 的对象。如果原记录包含 `message`，还会包含由该记录恢复出的 `BaseMessage`。

参见 [`serializeGeneration`](https://reference.langchain.com/javascript/langchain-core/caches/serializeGeneration)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/caches/index.ts#L9)
