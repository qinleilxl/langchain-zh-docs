---
title: transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/transform
descriptionZh: 将输入的异步生成器转换为产出解析结果的异步生成器。
status: translated
qualifiedName: "@langchain/core/output_parsers/StringOutputParser/transform"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/transform.ts#L47
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# transform

> [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser) 的方法。自 v1.4 起提供。

将输入的异步生成器转换为产出解析结果的异步生成器。

## 签名 {#signature}

```typescript
transform(
  inputGenerator: AsyncGenerator<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>>,
  options: BaseCallbackConfig
): AsyncGenerator<string>
```

此方法继承自 `BaseTransformOutputParser`，会逐个解析输入块，无需等所有输入到齐。

## 参数 {#parameters}

### `inputGenerator` {#inputGenerator}

类型：`AsyncGenerator<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>>`。必填。产出字符串或消息的异步生成器。

### `options` {#options}

类型：[`BaseCallbackConfig`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackConfig)。必填。回调配置对象。

## 返回值 {#returns}

`AsyncGenerator<string>`。逐项产出解析后的文本。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/transform.ts#L47)
