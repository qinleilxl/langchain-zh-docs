---
title: MergeDictsOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/MergeDictsOptions
descriptionZh: 指定合并消息字典时哪些键保留原值。
status: translated
qualifiedName: "@langchain/core/messages/MergeDictsOptions"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L455
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MergeDictsOptions

> `@langchain/core/messages` 接口。自 v1.4 起提供。

指定合并消息字典时哪些键保留原值。

传给 [`_mergeDicts`](https://reference.langchain.com/javascript/langchain-core/messages/_mergeDicts)。默认忽略键为 `index`、`created` 和 `timestamp`，因此不会误加索引或时间戳。

## 签名 {#signature}

```typescript
export interface MergeDictsOptions {
  ignoreKeys?: readonly string[];
}
```

## 属性 {#properties}

### `ignoreKeys` {#member-ignoreKeys-0}

类型：`readonly string[]`。可选。在合并数字或字符串时，这些键保留原值，不做相加或拼接。若要扩展默认键，可把 `DEFAULT_MERGE_IGNORE_KEYS` 与自定义键一并传入。

## 示例 {#examples}

```typescript
// Extend defaults with custom keys
{ ignoreKeys: [...DEFAULT_MERGE_IGNORE_KEYS, 'role', 'customField'] }
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L455)
