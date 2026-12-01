---
title: parsePartialJson
kind: function
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/parsePartialJson
descriptionZh: "解析可能不完整的 JSON 文本。"
status: translated
qualifiedName: "@langchain/core/output_parsers/parsePartialJson"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/json.ts#L320
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parsePartialJson

> `@langchain/core/output_parsers` 函数。自 v1.4 起提供。

## 签名 {#signature}

```typescript
parsePartialJson(s: string): any
```

## 参数 {#parameters}

### `s` {#s}

类型：`string`。必填。要解析的 JSON 文本。

## 返回值 {#returns}

`any`

## 实现说明

按固定版本源码，无法解析时返回 `null`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/json.ts#L320)
