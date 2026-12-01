---
title: parseToolCall
kind: function
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/parseToolCall
descriptionZh: "解析 OpenAI 原始工具调用。"
status: translated
qualifiedName: "@langchain/core/output_parsers/openai_tools/parseToolCall"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/openai_tools/json_output_tools_parsers.ts#L32
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parseToolCall

> `@langchain/core/output_parsers/openai_tools` 函数。自 v1.4 起提供。

## 签名 {#signature}

```typescript
parseToolCall(rawToolCall: Record<string, any>, options: __type): ToolCall<string, Record<string, any>> | undefined
```

## 参数 {#parameters}

### `rawToolCall` {#rawToolCall}

类型：`Record<string, any>`。必填。原始工具调用。

### `options` {#options}

类型：`__type`。必填。解析选项。

## 返回值 {#returns}

`ToolCall<string, Record<string, any>> | undefined`

## 实现说明

按固定版本源码，`returnId` 控制是否保留调用 ID，`partial` 控制是否允许不完整的 JSON 参数。没有 `function` 字段时返回 `undefined`；在非部分解析模式下，参数不是合法 JSON 时抛出 `OutputParserException`。源码还声明了可省略 `options` 的重载，上方保留官网显示的签名。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/openai_tools/json_output_tools_parsers.ts#L32)
