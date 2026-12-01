---
title: utils/stream
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/stream
descriptionZh: "在可读流、异步迭代器和带准备步骤的生成器之间转换。"
status: translated
qualifiedName: "@langchain/core/utils/stream"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/stream.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

此模块提供跨环境的异步流适配工具、流分支函数和增量合并工具。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/stream";
```

## 函数 {#functions}

### [`atee`](https://reference.langchain.com/javascript/langchain-core/utils/stream/atee) {#member-atee-0}

将一个异步生成器分成多个生成器，按各自的读取进度提供同一序列。分支数 `length` 默认为 `2`。

### [`concat`](https://reference.langchain.com/javascript/langchain-core/utils/stream/concat) {#member-concat-1}

按值的类型合并两个增量，例如拼接数组或字符串、相加数字，或递归合并对象属性。

### [`pipeGeneratorWithSetup`](https://reference.langchain.com/javascript/langchain-core/utils/stream/pipeGeneratorWithSetup) {#member-pipeGeneratorWithSetup-2}

为异步生成器运行准备步骤，并把准备结果传给转换函数。

## 类 {#classes}

### [`AsyncGeneratorWithSetup`](https://reference.langchain.com/javascript/langchain-core/utils/stream/AsyncGeneratorWithSetup) {#member-AsyncGeneratorWithSetup-0}

包装异步生成器，使调用方可通过 `setup` 获取准备步骤的结果。

### [`IterableReadableStream`](https://reference.langchain.com/javascript/langchain-core/utils/stream/IterableReadableStream) {#member-IterableReadableStream-1}

支持异步迭代语法的可读流，也可从其他可读流或异步生成器创建。

## 类型别名 {#type-aliases}

### [`IterableReadableStreamInterface`](https://reference.langchain.com/javascript/langchain-core/utils/stream/IterableReadableStreamInterface) {#member-IterableReadableStreamInterface-0}

兼容异步迭代的可读流接口。
