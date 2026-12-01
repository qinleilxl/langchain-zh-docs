---
title: isStructuredToolParams
kind: function
source: https://reference.langchain.com/javascript/langchain-core/tools/isStructuredToolParams
descriptionZh: "检查对象是否具有结构化工具定义所需的字段。"
status: translated
qualifiedName: "@langchain/core/tools/isStructuredToolParams"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L436
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export function isStructuredToolParams(
  tool?: unknown
): tool is StructuredToolParams
```

判断传入的值是否具有 `StructuredToolParams` 要求的属性。

该判断要求对象具有 `name` 和 `schema`，并检查模式是受支持的 Zod 模式，或具有受支持的 JSON Schema `type` 字段。它不会执行该工具。

## 参数 {#parameters}

### `tool` {#tool}

类型：`unknown`。

要判断是否符合 `StructuredToolParams` 的对象。

## 返回值 {#returns}

返回类型谓词 `tool is StructuredToolParams`。

相关类型：[`StructuredToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolParams)。

