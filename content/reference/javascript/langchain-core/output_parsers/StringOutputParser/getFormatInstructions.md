---
title: getFormatInstructions
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/getFormatInstructions
descriptionZh: 返回描述输出格式的字符串。
status: translated
qualifiedName: "@langchain/core/output_parsers/StringOutputParser/getFormatInstructions"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/string.ts#L43
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getFormatInstructions

> [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser) 的方法。自 v1.4 起提供。

返回描述输出格式的字符串。

## 签名 {#signature}

```typescript
getFormatInstructions(): string
```

## 返回值 {#returns}

`string`。固定版本源码中，本类的实现返回空字符串。

## 示例 {#examples}

下面是参考页用来说明格式的 JSON 示例。这不是本类方法的实际返回值。

```json
{
 "foo": "bar"
}
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/string.ts#L43)
