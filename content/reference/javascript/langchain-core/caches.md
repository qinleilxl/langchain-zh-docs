---
title: caches
kind: module
source: https://reference.langchain.com/javascript/langchain-core/caches
descriptionZh: "大语言模型生成结果的缓存基类、内存缓存和序列化工具。"
status: translated
qualifiedName: "@langchain/core/caches"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/caches/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

此模块定义了缓存模型生成结果的接口。可以直接使用内存实现，也可以继承基类接入其他存储。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/caches";
```

## 函数 {#functions}

### [`deserializeStoredGeneration`](https://reference.langchain.com/javascript/langchain-core/caches/deserializeStoredGeneration) {#member-deserializeStoredGeneration-0}

从存储格式恢复生成结果。若记录含有聊天消息，也会将它恢复为消息对象。

### [`serializeGeneration`](https://reference.langchain.com/javascript/langchain-core/caches/serializeGeneration) {#member-serializeGeneration-1}

将生成结果转换为可存储记录。聊天生成结果中的消息会一并转换。

## 类 {#classes}

### [`BaseCache`](https://reference.langchain.com/javascript/langchain-core/caches/BaseCache) {#member-BaseCache-0}

所有缓存的基类。每种缓存实现都应继承此类。

### [`InMemoryCache`](https://reference.langchain.com/javascript/langchain-core/caches/InMemoryCache) {#member-InMemoryCache-1}

在内存中缓存大语言模型的生成结果。

## 变量 {#variables}

### `defaultHashKeyEncoder` {#member-defaultHashKeyEncoder-0}

默认缓存键编码器。将输入片段用下划线拼接，再计算 SHA-256 哈希。
