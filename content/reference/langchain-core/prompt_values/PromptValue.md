---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue"
title: "PromptValue"
qualifiedName: "langchain_core.prompt_values.PromptValue"
descriptionZh: "语言模型输入的抽象基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L24"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

语言模型输入的抽象基类。

提示值既可转换成文本生成模型所需的字符串，也可转换成聊天模型所需的消息列表。它实现了 LangChain 序列化接口；具体子类需实现 `to_string()` 和 `to_messages()`，不能直接实例化此抽象类。

## 签名 {#signature}

~~~python
PromptValue(*args: Any) -> None
~~~

## 基类 {#extends}

[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)、`abc.ABC`

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/is_lc_serializable)：声明此类型可由 LangChain 序列化。
- <span id="member-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/get_lc_namespace)：获取此 LangChain 类型的序列化命名空间。
- <span id="member-to_string-2"></span>[`to_string`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/to_string)：将提示值转换为字符串。
- <span id="member-to_messages-3"></span>[`to_messages`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/to_messages)：将提示值转换为消息列表。

## 继承自 `Serializable` {#inherited-serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：从构造参数名到密钥 ID 的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：在序列化后的关键字参数中包含的属性。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：定义 Pydantic 模型的配置。
- <span id="inherited-Serializable-lc_id-0"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回用于序列化的唯一类标识。
- <span id="inherited-Serializable-to_json-1"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON 兼容结构。
- <span id="inherited-Serializable-to_json_not_implemented-2"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：返回表示未实现序列化的 JSON 兼容结构。
