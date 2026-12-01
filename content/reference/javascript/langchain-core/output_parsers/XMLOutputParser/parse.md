---
title: parse
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/parse
descriptionZh: "解析一次 LLM 调用的 XML 输出。"
status: translated
qualifiedName: "@langchain/core/output_parsers/XMLOutputParser/parse"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/xml.ts#L74
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parse

> [`XMLOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser) 的方法。自 v1.4 起提供。

解析一次 LLM 调用的输出。

## 签名 {#signature}

```typescript
parse(text: string): Promise<XMLResult>
```

## 参数 {#parameters}

### `text` {#text}

类型：`string`。必填。要解析的 LLM 输出。

## 返回值 {#returns}

`Promise<XMLResult>`。解析后的输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/xml.ts#L74)
