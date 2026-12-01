---
title: parseJsonMarkdown
kind: function
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/parseJsonMarkdown
descriptionZh: "从 Markdown 文本中提取 JSON 并交给解析函数。"
status: translated
qualifiedName: "@langchain/core/output_parsers/parseJsonMarkdown"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/json.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parseJsonMarkdown

> `@langchain/core/output_parsers` 函数。自 v1.4 起提供。

## 签名 {#signature}

```typescript
parseJsonMarkdown(s: string, parser: (s: string) => any = parsePartialJson): any
```

## 参数 {#parameters}

### `s` {#s}

类型：`string`。必填。要处理的字符串。

### `parser` {#parser}

类型：`(s: string) => any`。可选。解析函数。默认值：`parsePartialJson`。

## 返回值 {#returns}

`any`

## 实现说明

按固定版本源码，函数会取第一段围栏内的内容；未找到围栏时直接解析去掉首尾空白的输入。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/json.ts#L1)
