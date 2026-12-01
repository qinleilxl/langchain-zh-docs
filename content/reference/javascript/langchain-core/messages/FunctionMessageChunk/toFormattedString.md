---
title: toFormattedString
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk/toFormattedString
descriptionZh: "按指定格式生成可读的消息字符串。该版本默认使用 \"pretty\" 格式。"
status: translated
qualifiedName: "@langchain/core/messages/FunctionMessageChunk/toFormattedString"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L406
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# toFormattedString

> `@langchain/core/messages` 中 [`FunctionMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk) 的方法。

按指定格式生成可读的消息字符串。该版本默认使用 `"pretty"` 格式。

## 签名 {#signature}

```typescript
toFormattedString(format: MessageStringFormat = "pretty"): string
```

## 参数 {#parameters}

### `format` {#format}

类型：`MessageStringFormat`。可选。消息的显示格式。默认值为 `"pretty"`。

## 返回值 {#returns}

`string`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L406)
