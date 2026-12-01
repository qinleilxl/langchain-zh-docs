---
title: mergeUsageMetadata
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/mergeUsageMetadata
descriptionZh: 累加两份 token 用量统计。
status: translated
qualifiedName: "@langchain/core/messages/mergeUsageMetadata"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L169
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# mergeUsageMetadata

分别累加 `input_tokens`、`output_tokens` 和 `total_tokens`，并按对应字段合并输入和输出的 token 明细。缺少的数值按 0 计算。`total_tokens` 按两份记录中已有的总数相加，不会根据输入和输出的计数重新计算。

## 签名 {#signature}

```typescript
export function mergeUsageMetadata(
  a?: UsageMetadata,
  b?: UsageMetadata
): UsageMetadata;
```

## 参数 {#parameters}

### `a` {#a}

类型：`UsageMetadata`。可选。第一份用量元数据。

### `b` {#b}

类型：`UsageMetadata`。可选。第二份用量元数据。

## 返回值 {#returns}

`UsageMetadata`。返回合并后的用量统计。即便没有提供任何明细，也会返回输入和输出明细对象。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L169)
