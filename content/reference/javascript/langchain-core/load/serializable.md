---
title: load/serializable
kind: module
source: https://reference.langchain.com/javascript/langchain-core/load/serializable
descriptionZh: "LangChain 对象的序列化基类，以及构造器和机密引用等序列化格式。"
status: translated
qualifiedName: "@langchain/core/load/serializable"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

实现 `Serializable` 可让 LangChain 记录对象的模块路径、类名和构造参数。序列化格式同时区分构造记录、机密引用和未实现序列化的对象。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/load/serializable";
```

## 函数 {#functions}

### [`get_lc_unique_name`](https://reference.langchain.com/javascript/langchain-core/load/serializable/get_lc_unique_name) {#member-get_lc_unique_name-0}

获取当前模块自己的唯一名称，而不是父类的实现。不要覆写此辅助函数；应在子类中覆写 `lc_name()`。

## 类 {#classes}

### [`Serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable) {#member-Serializable-0}

可序列化对象的抽象基类，负责生成对象 ID 并将对象转换为可写入 JSON 的表示。

## 接口 {#interfaces}

### [`BaseSerialized`](https://reference.langchain.com/javascript/langchain-core/load/serializable/BaseSerialized) {#member-BaseSerialized-0}

序列化记录的公共字段，包括格式版本 `lc`、类型 `type` 和标识符 `id`。

### [`SerializableInterface`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializableInterface) {#member-SerializableInterface-1}

声明对象可提供的 LangChain 标识符 `lc_id`。

### [`SerializableLike`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializableLike) {#member-SerializableLike-2}

可序列化对象的结构接口，按对象字段和方法匹配，以避免循环导入。

### [`SerializedConstructor`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializedConstructor) {#member-SerializedConstructor-3}

`type` 为 `"constructor"` 的记录，包含构造参数 `kwargs`。

### [`SerializedNotImplemented`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializedNotImplemented) {#member-SerializedNotImplemented-4}

`type` 为 `"not_implemented"` 的记录，表示对象未实现可用的序列化。

### [`SerializedSecret`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializedSecret) {#member-SerializedSecret-5}

`type` 为 `"secret"` 的记录，用标识符引用机密，而不是直接保存值。

## 类型别名 {#type-aliases}

### [`Serialized`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serialized) {#member-Serialized-0}

构造记录、机密引用和未实现序列化记录的联合类型。
