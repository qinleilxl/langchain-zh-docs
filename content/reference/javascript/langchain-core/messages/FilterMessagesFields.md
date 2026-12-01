---
title: FilterMessagesFields
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/FilterMessagesFields
descriptionZh: 指定筛选消息时按名称、类型或 ID 保留和排除哪些消息。
status: translated
qualifiedName: "@langchain/core/messages/FilterMessagesFields"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L64
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# FilterMessagesFields

> `@langchain/core/messages` 接口。自 v1.4 起提供。

指定筛选消息时按名称、类型或 ID 保留和排除哪些消息。

传给 [`filterMessages`](https://reference.langchain.com/javascript/langchain-core/messages/filterMessages)。满足任一排除规则的消息都会丢弃；设置了保留规则时，剩余消息须满足其中至少一条。未设置任何保留规则时，保留所有未被排除的消息。

## 签名 {#signature}

```typescript
export interface FilterMessagesFields {
  includeNames?: string[];
  excludeNames?: string[];
  includeTypes?: MessageTypeOrClass[];
  excludeTypes?: MessageTypeOrClass[];
  includeIds?: string[];
  excludeIds?: string[];
}
```

## 属性 {#properties}

### `excludeIds` {#member-excludeIds-0}

类型：`string[]`。可选。排除列表中的消息 ID。

### `excludeNames` {#member-excludeNames-1}

类型：`string[]`。可选。排除列表中的消息名称。

### `excludeTypes` {#member-excludeTypes-2}

类型：`MessageTypeOrClass[]`。可选。排除列表中的消息类型；可指定 [`MessageTypeOrClass`](https://reference.langchain.com/javascript/langchain-core/messages/MessageTypeOrClass) 中的角色字符串或消息类。

### `includeIds` {#member-includeIds-3}

类型：`string[]`。可选。纳入列表中的消息 ID。

### `includeNames` {#member-includeNames-4}

类型：`string[]`。可选。纳入列表中的消息名称。

### `includeTypes` {#member-includeTypes-5}

类型：`MessageTypeOrClass[]`。可选。纳入列表中的消息类型；可指定 [`MessageTypeOrClass`](https://reference.langchain.com/javascript/langchain-core/messages/MessageTypeOrClass) 中的角色字符串或消息类。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L64)
