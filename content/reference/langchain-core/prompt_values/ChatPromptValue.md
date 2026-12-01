---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue"
title: "ChatPromptValue"
qualifiedName: "langchain_core.prompt_values.ChatPromptValue"
descriptionZh: "由聊天消息构成的提示值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L80"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

由聊天消息构成的提示值。

保存一个有序的聊天消息序列。可返回按该顺序拼接的字符串，也可生成包含同一组消息的新列表。

## 签名 {#signature}

~~~python
ChatPromptValue(
    *args: Any,
    messages: Sequence[BaseMessage],
) -> None
~~~

## 基类 {#extends}

[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)

## 字段 {#properties}

- <span id="member-messages-0"></span>[`messages`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue/messages)：构成聊天提示的消息序列。

## 方法 {#methods}

- <span id="member-to_string-0"></span>[`to_string`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue/to_string)：将聊天提示转换为字符串。
- <span id="member-to_messages-1"></span>[`to_messages`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue/to_messages)：以列表形式返回聊天提示中的消息。
- <span id="member-get_lc_namespace-2"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue/get_lc_namespace)：获取此 LangChain 类型的序列化命名空间。

## 继承自 `PromptValue` {#inherited-promptvalue}

- <span id="inherited-PromptValue-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/is_lc_serializable)：声明此类型可由 LangChain 序列化。

## 继承自 `Serializable` {#inherited-serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：从构造参数名到密钥 ID 的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：在序列化后的关键字参数中包含的属性。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：定义 Pydantic 模型的配置。
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：判断类是否支持 LangChain 序列化。
- <span id="inherited-Serializable-lc_id-1"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回用于序列化的唯一类标识。
- <span id="inherited-Serializable-to_json-2"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON 兼容结构。
- <span id="inherited-Serializable-to_json_not_implemented-3"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：返回表示未实现序列化的 JSON 兼容结构。
