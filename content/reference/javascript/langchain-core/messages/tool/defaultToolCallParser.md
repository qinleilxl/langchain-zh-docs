---
title: defaultToolCallParser
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/defaultToolCallParser
descriptionZh: 将原始工具调用分为解析成功和解析失败两组。
status: translated
qualifiedName: "@langchain/core/messages/tool/defaultToolCallParser"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L338
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# defaultToolCallParser

这是 `@langchain/core/messages/tool` 中的导出，也可从 [`defaultToolCallParser`](https://reference.langchain.com/javascript/langchain-core/messages/defaultToolCallParser) 所在的 `@langchain/core/messages` 入口导入。

解析带有 `function` 字段的原始工具调用，跳过没有该字段或该字段为假值的记录。它会用 `JSON.parse()` 读取 `function.arguments`，但不会按工具定义校验解析后的参数。

## 签名 {#signature}

```typescript
defaultToolCallParser(
  rawToolCalls: Record<string, any>[]
): [ToolCall<string, Record<string, any>>[], InvalidToolCall<string>[]]
```

## 参数 {#parameters}

### `rawToolCalls` {#rawToolCalls}

类型：`Record<string, any>[]`。必填。原始记录数组，典型字段包括 `id`、`function.name` 和 `function.arguments`。

## 返回值 {#returns}

一个二元组：第一项为解析成功的 [`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/ToolCall)[]，第二项为解析失败的 [`InvalidToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/InvalidToolCall)[]。失败条目保留原名称、参数和 ID，并将 `error` 设为 `"Malformed args."`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L338)
