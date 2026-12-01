---
title: BaseCache
kind: class
source: https://reference.langchain.com/javascript/langchain-core/caches/BaseCache
descriptionZh: "定义所有模型缓存实现的查找、更新和键编码契约。"
status: translated
qualifiedName: "@langchain/core/caches/BaseCache"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/caches/index.ts#L35
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseCache

> `@langchain/core/caches` 类。上游参考页标注为自 v1.4 起提供。

所有缓存实现都应继承此抽象基类。泛型 `T` 是单个缓存条目的值类型，默认为 `Generation[]`。

## 签名 {#signature}

```typescript
export abstract class BaseCache<T = Generation[]>
```

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/caches/BaseCache/constructor) {#member-constructor-0}

类型 `BaseCache<T>` 没有显式构造参数，也不能直接实例化。

## 属性 {#properties}

### `keyEncoder` {#member-keyEncoder-0}

受保护的字段，类型为 [`HashKeyEncoder`](https://reference.langchain.com/javascript/langchain-core/utils/hash/HashKeyEncoder)。默认编码器将输入片段用下划线拼接后计算 SHA-256 哈希。

## 方法 {#methods}

### [`lookup`](https://reference.langchain.com/javascript/langchain-core/caches/BaseCache/lookup) {#member-lookup-0}

```typescript
abstract lookup(prompt: string, llmKey: string): Promise<T | null>;
```

通过提示 `prompt` 和模型配置键 `llmKey` 查找记录。返回对应的缓存值；未命中时返回 `null`。

### [`makeDefaultKeyEncoder`](https://reference.langchain.com/javascript/langchain-core/caches/BaseCache/makeDefaultKeyEncoder) {#member-makeDefaultKeyEncoder-1}

```typescript
makeDefaultKeyEncoder(keyEncoderFn: HashKeyEncoder): void
```

用 `keyEncoderFn` 替换此实例的键编码器。该函数接收提示和模型配置键，返回用于缓存查找的字符串键。

### [`update`](https://reference.langchain.com/javascript/langchain-core/caches/BaseCache/update) {#member-update-2}

```typescript
abstract update(prompt: string, llmKey: string, value: T): Promise<void>;
```

将 `value` 写入由提示和模型配置键确定的缓存条目。返回的 Promise 不携带值。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/caches/index.ts#L35)
