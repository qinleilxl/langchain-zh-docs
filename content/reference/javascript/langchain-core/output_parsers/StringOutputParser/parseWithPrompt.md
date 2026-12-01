---
title: parseWithPrompt
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/parseWithPrompt
descriptionZh: 提供提示词上下文的文本解析入口，默认直接调用 parse。
status: translated
qualifiedName: "@langchain/core/output_parsers/StringOutputParser/parseWithPrompt"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L123
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parseWithPrompt

> [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser) 的方法。自 v1.4 起提供。

提供提示词上下文的文本解析入口，默认直接调用 `parse`。

## 签名 {#signature}

```typescript
parseWithPrompt(
  text: string,
  _prompt: BasePromptValueInterface,
  callbacks: Callbacks
): Promise<string>
```

> **源码说明：** 参考页的签名未显示 `callbacks` 的 `?`。同页参数表及固定版本源码均表明该参数可选。

## 参数 {#parameters}

### `text` {#text}

类型：`string`。必填。要解析的文本。

### `_prompt` {#_prompt}

类型：[`BasePromptValueInterface`](https://reference.langchain.com/javascript/langchain-core/prompt_values/BasePromptValueInterface)。必填。调用 LLM 时使用的提示词；默认实现不会读取它。

### `callbacks` {#callbacks}

类型：[`Callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/Callbacks)。可选。传给解析器的回调。

## 返回值 {#returns}

`Promise<string>`。解析后的文本。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L123)
