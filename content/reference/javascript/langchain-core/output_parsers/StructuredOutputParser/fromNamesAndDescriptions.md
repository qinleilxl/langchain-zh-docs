---
title: fromNamesAndDescriptions
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StructuredOutputParser/fromNamesAndDescriptions
descriptionZh: "根据一组名称和说明创建结构化输出解析器。"
status: translated
qualifiedName: "@langchain/core/output_parsers/StructuredOutputParser/fromNamesAndDescriptions"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/structured.ts#L66
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# fromNamesAndDescriptions

> [`StructuredOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StructuredOutputParser) 的方法。自 v1.4 起提供。

根据一组名称和说明创建新的 `StructuredOutputParser`。

## 签名 {#signature}

```typescript
fromNamesAndDescriptions<S extends __type>(schemas: S): StructuredOutputParser<ZodObject<__type, "strip", ZodTypeAny, __type, __type>>
```

## 参数 {#parameters}

### `schemas` {#schemas}

类型：`S`。必填。对象的键是名称，值是对应的说明。

## 返回值 {#returns}

`StructuredOutputParser<ZodObject<__type, "strip", ZodTypeAny, __type, __type>>`。新的 `StructuredOutputParser` 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/structured.ts#L66)
