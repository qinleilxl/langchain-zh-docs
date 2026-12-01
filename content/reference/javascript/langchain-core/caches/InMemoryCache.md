---
title: InMemoryCache
kind: class
source: https://reference.langchain.com/javascript/langchain-core/caches/InMemoryCache
descriptionZh: "在内存中保存大语言模型的生成结果。"
status: translated
qualifiedName: "@langchain/core/caches/InMemoryCache"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/caches/index.ts#L58
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# InMemoryCache

> `@langchain/core/caches` 类。上游参考页标注为自 v1.4 起提供。

将缓存条目保存在内存中的 `Map` 中。泛型 `T` 默认为 `Generation[]`。

## 签名 {#signature}

```typescript
export class InMemoryCache<T = Generation[]> extends BaseCache<T>
```

## 基类 {#bases}

[`BaseCache<T>`](https://reference.langchain.com/javascript/langchain-core/caches/BaseCache)。

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/caches/InMemoryCache/constructor) {#member-constructor-0}

```typescript
constructor(map?: Map<string, T>)
```

可传入已有的 `Map` 作为缓存存储。省略时创建一个新的空映射。

## 属性 {#properties}

### `keyEncoder` {#member-keyEncoder-0}

类型：`HashKeyEncoder`。继承的受保护键编码器。

## 方法 {#methods}

### [`lookup`](https://reference.langchain.com/javascript/langchain-core/caches/InMemoryCache/lookup) {#member-lookup-0}

```typescript
lookup(prompt: string, llmKey: string): Promise<T | null>
```

按提示 `prompt` 和模型配置键 `llmKey` 查找缓存。没有对应记录时返回 `null`。

### [`makeDefaultKeyEncoder`](https://reference.langchain.com/javascript/langchain-core/caches/InMemoryCache/makeDefaultKeyEncoder) {#member-makeDefaultKeyEncoder-1}

```typescript
makeDefaultKeyEncoder(keyEncoderFn: HashKeyEncoder): void
```

设置当前实例的键编码函数。函数接收提示和模型配置键，返回用于缓存的字符串键。

### [`update`](https://reference.langchain.com/javascript/langchain-core/caches/InMemoryCache/update) {#member-update-2}

```typescript
update(prompt: string, llmKey: string, value: T): Promise<void>
```

按提示和模型配置键写入 `value`。更新已有键时会替换旧值。

### [`global`](https://reference.langchain.com/javascript/langchain-core/caches/InMemoryCache/global) {#member-global-3}

```typescript
static global(): InMemoryCache
```

返回使用预设全局 `Map` 的实例。每次调用会创建新的缓存实例，但这些实例共享底层映射。

## 继承自 `BaseCache` {#inherited-from-basecache}

### `keyEncoder` {#inherited-BaseCache-keyEncoder-0}

基类提供默认编码器，用来把提示和模型配置键合并为查找用的字符串。

### [`lookup`](https://reference.langchain.com/javascript/langchain-core/caches/BaseCache/lookup) {#inherited-BaseCache-lookup-0}

基类规定缓存未命中时可返回 `null`。

### [`makeDefaultKeyEncoder`](https://reference.langchain.com/javascript/langchain-core/caches/BaseCache/makeDefaultKeyEncoder) {#inherited-BaseCache-makeDefaultKeyEncoder-1}

基类方法替换当前实例的键编码器。

### [`update`](https://reference.langchain.com/javascript/langchain-core/caches/BaseCache/update) {#inherited-BaseCache-update-2}

基类定义缓存写入契约，由具体缓存实现完成写入。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/caches/index.ts#L58)
