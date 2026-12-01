---
title: utils/format
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/format
descriptionZh: "定义单向和双向的数据格式转换函数。"
status: translated
qualifiedName: "@langchain/core/utils/format"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/format.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

这些类型用于在统一的内部数据格式与各提供商使用的格式之间转换数据。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/format";
```

## 类型别名 {#type-aliases}

### [`Converter`](https://reference.langchain.com/javascript/langchain-core/utils/format/Converter) {#member-Converter-0}

将数据从一种格式转为另一种格式的函数，常用于在提供商专用格式和标准内部格式之间转换消息内容块。

### [`ConverterPair`](https://reference.langchain.com/javascript/langchain-core/utils/format/ConverterPair) {#member-ConverterPair-1}

一对方向相反的转换函数。消息系统通过这组函数在提供商专用格式（例如 OpenAI、Anthropic 和 Google 的格式）与标准内容块之间转换。`encode` 通常从标准格式转成提供商格式，`decode` 则反向转换。
