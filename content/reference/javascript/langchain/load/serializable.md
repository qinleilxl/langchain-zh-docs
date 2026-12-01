---
source: https://reference.langchain.com/javascript/langchain/load/serializable
title: load/serializable
kind: module
status: translated
version: 1.6.6
sourceDate: 2026-11-15
since: 1.1
qualifiedName: "langchain/load/serializable"
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/load/serializable.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
descriptionZh: 提供 LangChain 对象序列化使用的基类、接口和类型。
---

提供 LangChain 对象序列化使用的基类、接口和类型。

## 导入 {#signature}

```typescript
import { ... } from "langchain/load/serializable";
```

将示例中的 `...` 替换为要导入的标识符。

## 函数 {#functions}

### [`get_lc_unique_name`](https://reference.langchain.com/javascript/langchain/load/serializable/get_lc_unique_name) {#member-get_lc_unique_name-0}

返回类型：`string`。

获取当前模块的唯一名称，而不是沿用父类中定义的名称。子类不应重写此方法，应改为重写 `lc_name`。

## 类 {#classes}

### [`Serializable`](https://reference.langchain.com/javascript/langchain/load/serializable/Serializable) {#member-Serializable-0}

## 接口 {#interfaces}

### [`BaseSerialized`](https://reference.langchain.com/javascript/langchain/load/serializable/BaseSerialized) {#member-BaseSerialized-0}

### [`SerializableInterface`](https://reference.langchain.com/javascript/langchain/load/serializable/SerializableInterface) {#member-SerializableInterface-1}

### [`SerializableLike`](https://reference.langchain.com/javascript/langchain/load/serializable/SerializableLike) {#member-SerializableLike-2}

可序列化对象的接口。它采用鸭子类型，避免循环导入。

### [`SerializedConstructor`](https://reference.langchain.com/javascript/langchain/load/serializable/SerializedConstructor) {#member-SerializedConstructor-3}

### [`SerializedNotImplemented`](https://reference.langchain.com/javascript/langchain/load/serializable/SerializedNotImplemented) {#member-SerializedNotImplemented-4}

### [`SerializedSecret`](https://reference.langchain.com/javascript/langchain/load/serializable/SerializedSecret) {#member-SerializedSecret-5}

## 类型别名 {#type-aliases}

### [`Serialized`](https://reference.langchain.com/javascript/langchain/load/serializable/Serialized) {#member-Serialized-0}

`Serialized: SerializedConstructor | SerializedSecret | SerializedNotImplemented`
