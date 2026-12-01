---
title: invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/invoke
descriptionZh: 使用给定输入和可选配置调用解析器。
status: translated
qualifiedName: "@langchain/core/output_parsers/StringOutputParser/invoke"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L72
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# invoke

> [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser) 的方法。自 v1.4 起提供。

使用给定输入和可选配置调用解析器。

## 签名 {#signature}

```typescript
invoke(
  input: string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>,
  options: RunnableConfig<Record<string, any>>
): Promise<string>
```

字符串输入会用作一条生成结果的文本。对于 `BaseMessage`，生成结果会同时保留原消息和转换成字符串的消息内容。两种情况下都会调用 `parseResult`。

> **源码说明：** 参考页的签名未显示 `options` 的 `?`。同页参数表及固定版本源码均表明该参数可选。

## 参数 {#parameters}

### `input` {#input}

类型：`string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>`。必填。要解析的字符串或消息。

### `options` {#options}

类型：[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)`<Record<string, any>>`。可选。Runnable 配置。

## 返回值 {#returns}

`Promise<string>`。解析后的文本。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L72)
