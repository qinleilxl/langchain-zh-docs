---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonOutputParser/constructor
descriptionZh: 构造一个将模型输出解析为 JSON 对象的解析器，可设置流式差异输出。
status: translated
qualifiedName: "@langchain/core/output_parsers/JsonOutputParser/constructor"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/transform.ts#L74
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`JsonOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonOutputParser) 的构造函数。自 v1.4 起提供。

构造一个将模型输出解析为 JSON 对象的解析器，可设置流式差异输出。

## 签名 {#signature}

```typescript
constructor<
  T extends Record<string, any> = Record<string, any>
>(fields: BaseCumulativeTransformOutputParserInput): JsonOutputParser<T>
```

> **源码说明：** `JsonOutputParser` 继承 `BaseCumulativeTransformOutputParser` 的构造函数。参考页的签名未显示 `fields` 的 `?`；同页参数表及固定版本源码均表明它可选。固定版本的类声明把泛型 `T` 约束为 `Record<string, any>`。

## 参数 {#parameters}

### `fields` {#fields}

类型：[`BaseCumulativeTransformOutputParserInput`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParserInput)。可选。该配置对象可包含 `diff?: boolean`，默认关闭。开启后，流式输出是上一份与当前解析值之间的 JSON Patch 操作，而非当前的部分 JSON 对象。

## 返回值 {#returns}

`JsonOutputParser<T>` 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/transform.ts#L74)
