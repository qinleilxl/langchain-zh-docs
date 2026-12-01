---
title: "Serializable"
kind: "class"
descriptionZh: "LangChain 可序列化对象的基类。"
qualifiedName: "langchain_core.load.serializable.Serializable"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/Serializable"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L107"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

LangChain 可序列化对象的基类。

此类支持将对象转换为 LangChain 的 JSON 序列化表示。它依赖以下方法和属性：

- [`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)决定是否允许序列化。仅继承 `Serializable` 不会自动启用序列化，避免意外写出不应序列化的对象。
- [`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)返回对象的命名空间。反序列化时，[`Reviver`](https://reference.langchain.com/python/langchain-core/load/load/Reviver)据此找到应实例化的类。另有[映射表](https://reference.langchain.com/python/langchain-core/load/mapping)处理不同版本之间移动或更名的类。
- [`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)将构造参数名称映射到密钥标识符。
- [`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)指定还应写入序列化记录的属性。

## 签名 {#signature}

~~~python
Serializable(*args: Any, **kwargs: Any) -> None
~~~

## 基类 {#extends}

`pydantic.BaseModel`、`abc.ABC`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(self, *args: Any, **kwargs: Any) -> None
~~~

## 属性 {#properties}

- <span id="member-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：构造参数名称到密钥标识符的映射。
- <span id="member-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：指定要纳入序列化关键字参数的附加属性。
- <span id="member-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：基类使用的 Pydantic 模型配置。

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：判断类是否允许序列化。
- <span id="member-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：返回 LangChain 对象的序列化命名空间。
- <span id="member-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回用于序列化的类标识符。
- <span id="member-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：生成对象的 LangChain 序列化记录。
- <span id="member-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：为当前对象生成不可序列化的占位记录。
