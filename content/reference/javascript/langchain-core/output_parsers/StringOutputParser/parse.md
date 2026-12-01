---
title: parse
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/parse
descriptionZh: 解析一次大语言模型（LLM）调用产生的字符串。本类的实现原样返回输入文本。
status: translated
qualifiedName: "@langchain/core/output_parsers/StringOutputParser/parse"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/string.ts#L39
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parse

> [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser) 的方法。自 v1.4 起提供。

解析一次大语言模型（LLM）调用产生的字符串。本类的实现原样返回输入文本。

## 签名 {#signature}

```typescript
parse(text: string): Promise<string>
```

参考页同时说明了此方法在输出解析器基类中的用途：子类可以实现该方法，以定义如何解析模型产生的字符串。

## 参数 {#parameters}

### `text` {#text}

类型：`string`。必填。一次 LLM 调用产生的字符串。

## 返回值 {#returns}

`Promise<string>`。该 Promise 兑现为原始的 `text`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/string.ts#L39)
