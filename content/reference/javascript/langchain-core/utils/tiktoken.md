---
title: utils/tiktoken
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/tiktoken
descriptionZh: "按编码名或模型加载 Tiktoken 编码器。"
status: translated
qualifiedName: "@langchain/core/utils/tiktoken"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/tiktoken.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

这两个函数使用 `js-tiktoken` 加载编码并按编码名称缓存结果。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/tiktoken";
```

## 函数 {#functions}

### [`encodingForModel`](https://reference.langchain.com/javascript/langchain-core/utils/tiktoken/encodingForModel) {#member-encodingForModel-0}

查找指定模型所用的编码名称，并通过 `getEncoding()` 异步加载对应的 Tiktoken 编码器。

### [`getEncoding`](https://reference.langchain.com/javascript/langchain-core/utils/tiktoken/getEncoding) {#member-getEncoding-1}

根据编码名称异步读取编码数据并构造 Tiktoken。并发调用可共用缓存；加载失败时清除该缓存项。
