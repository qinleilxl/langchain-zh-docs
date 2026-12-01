---
title: utils/hash
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/hash
descriptionZh: "导出 SHA-256 实现和哈希键编码函数类型。"
status: translated
qualifiedName: "@langchain/core/utils/hash"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/hash.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

此模块可为缓存等场景生成哈希键。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/hash";
```

## 函数 {#functions}

### [`sha256`](https://reference.langchain.com/javascript/langchain-core/utils/hash/sha256) {#member-sha256-0}

从模块自带的 SHA-256 实现重新导出的哈希函数。

## 类型别名 {#type-aliases}

### [`HashKeyEncoder`](https://reference.langchain.com/javascript/langchain-core/utils/hash/HashKeyEncoder) {#member-HashKeyEncoder-0}

对哈希键进行编码的函数类型。接收任意数量的字符串（如提示词和语言模型键），返回一个作为哈希键的字符串。
