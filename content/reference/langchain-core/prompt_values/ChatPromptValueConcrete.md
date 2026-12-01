---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValueConcrete"
title: "ChatPromptValueConcrete"
qualifiedName: "langchain_core.prompt_values.ChatPromptValueConcrete"
descriptionZh: "显式枚举受支持消息类型的聊天提示值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L152"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

显式枚举受支持消息类型的聊天提示值。

继承自 [`ChatPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue)，用于外部使用的数据模式。字段 `messages` 使用 [`AnyMessage`](https://reference.langchain.com/python/langchain-core/messages/utils/AnyMessage) 明确列出接受的消息及消息分块类型。

## 签名 {#signature}

~~~python
ChatPromptValueConcrete(
    *args: Any,
    messages: Sequence[AnyMessage],
    type: Literal['ChatPromptValueConcrete'] = 'ChatPromptValueConcrete',
) -> None
~~~

## 基类 {#extends}

[`ChatPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue)

## 字段 {#properties}

- <span id="member-messages-0"></span>[`messages`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValueConcrete/messages)：用于外部数据模式的消息序列。
- <span id="member-type-1"></span>[`type`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValueConcrete/type)：仅用于序列化的类型标识。

## 继承自 `ChatPromptValue` {#inherited-chatpromptvalue}

- <span id="inherited-ChatPromptValue-to_string-0"></span>[`to_string`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue/to_string)：将聊天提示转换为字符串。
- <span id="inherited-ChatPromptValue-to_messages-1"></span>[`to_messages`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue/to_messages)：以列表形式返回聊天提示中的消息。
- <span id="inherited-ChatPromptValue-get_lc_namespace-2"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue/get_lc_namespace)：获取此 LangChain 类型的序列化命名空间。

## 继承自 `PromptValue` {#inherited-promptvalue}

- <span id="inherited-PromptValue-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/is_lc_serializable)：声明此类型可由 LangChain 序列化。
- <span id="inherited-PromptValue-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/get_lc_namespace)：获取此 LangChain 类型的序列化命名空间。
- <span id="inherited-PromptValue-to_string-2"></span>[`to_string`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/to_string)：将提示值转换为字符串。
- <span id="inherited-PromptValue-to_messages-3"></span>[`to_messages`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/to_messages)：将提示值转换为消息列表。

## 继承自 `Serializable` {#inherited-serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：从构造参数名到密钥 ID 的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：在序列化后的关键字参数中包含的属性。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：定义 Pydantic 模型的配置。
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：判断类是否支持 LangChain 序列化。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：返回此类的 LangChain 序列化命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回用于序列化的唯一类标识。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON 兼容结构。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：返回表示未实现序列化的 JSON 兼容结构。
