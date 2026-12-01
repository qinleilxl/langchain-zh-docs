---
title: mergeResponseMetadata
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/mergeResponseMetadata
descriptionZh: 按字段合并聊天模型的响应元数据。
status: translated
qualifiedName: "@langchain/core/messages/mergeResponseMetadata"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L11
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# mergeResponseMetadata

使用 `_mergeDicts` 合并两份响应元数据，沿用其递归字段合并规则。例如，传入的非空 `model_provider` 或 `output_version` 字符串会覆盖左侧值。

## 签名 {#signature}

```typescript
export function mergeResponseMetadata(
  a?: ResponseMetadata,
  b?: ResponseMetadata
): ResponseMetadata;
```

## 参数 {#parameters}

### `a` {#a}

类型：`ResponseMetadata`。可选。已有的响应元数据。

### `b` {#b}

类型：`ResponseMetadata`。可选。要合并的响应元数据。

## 返回值 {#returns}

`ResponseMetadata`。两侧均未提供时返回空对象。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L11)
