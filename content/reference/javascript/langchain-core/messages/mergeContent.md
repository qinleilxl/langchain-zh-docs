---
title: mergeContent
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/mergeContent
descriptionZh: 合并字符串或内容块形式的消息内容。
status: translated
qualifiedName: "@langchain/core/messages/mergeContent"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L110
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# mergeContent

> `@langchain/core/messages` 函数。自 v1.4 起提供。

按参数顺序合并两段消息内容。两段内容都是字符串时直接拼接，不插入分隔符。两段内容都是内容块数组时，会尝试合并对应的内容块。例如，两侧的块都没有 `index` 时，可以按相同的 `id` 匹配。普通内容块数组与非空字符串混用时，字符串会被转换成文本块。

如果数组中含有旧版数据内容块，字符串的包装形式取决于它的位置：位于前面时使用 `{ type: "text", source_type: "text", text }`，位于后面时使用 `{ type: "file", source_type: "text", text }`。

## 签名 {#signature}

```typescript
mergeContent(firstContent: MessageContent, secondContent: MessageContent): MessageContent
```

## 参数 {#parameters}

### `firstContent` {#firstContent}

类型：[`MessageContent`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContent)。必填。前一段内容。若传入空字符串，则直接返回后一段内容。

### `secondContent` {#secondContent}

类型：[`MessageContent`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContent)。必填。后一段内容。若传入空字符串，则直接返回前一段内容。

## 返回值 {#returns}

[`MessageContent`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContent)。合并后的字符串或内容块数组。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L110)
