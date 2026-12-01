---
title: _baseMessageToString
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_baseMessageToString
descriptionZh: 把消息内容转换为解析器使用的字符串。
status: translated
qualifiedName: "@langchain/core/output_parsers/StringOutputParser/_baseMessageToString"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L52
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _baseMessageToString

> [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser) 的方法。自 v1.4 起提供。

把消息内容转换为解析器使用的字符串。

## 签名 {#signature}

```typescript
_baseMessageToString(message: BaseMessage): string
```

这是继承自 `BaseLLMOutputParser` 的受保护方法。字符串内容会原样返回，内容块数组则由本类的 `_baseMessageContentToString` 逐块处理并拼接。

## 参数 {#parameters}

### `message` {#message}

类型：[`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)。必填。待转换的消息。

## 返回值 {#returns}

`string`。转换后的消息内容。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L52)
