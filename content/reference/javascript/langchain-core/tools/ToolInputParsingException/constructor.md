---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/tools/ToolInputParsingException/constructor
descriptionZh: "根据错误消息和可选的原始输出创建工具输入解析异常。"
status: translated
qualifiedName: "@langchain/core/tools/ToolInputParsingException/constructor"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/utils.ts#L33
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
constructor(message: string, output?: string);
```

此条目属于 [`ToolInputParsingException`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInputParsingException)。

根据错误消息和可选的原始输出创建工具输入解析异常。

## 参数 {#parameters}

### `message` {#message}

类型：`string`。

描述解析失败原因的错误消息。

### `output` {#output}

类型：`string`。

可选值，保存导致解析失败的原始输出。

## 返回值 {#returns}

返回已初始化的 `ToolInputParsingException` 实例。

相关类型：[`ToolInputParsingException`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInputParsingException)。

