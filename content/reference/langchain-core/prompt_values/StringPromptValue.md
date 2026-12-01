---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue"
title: "StringPromptValue"
qualifiedName: "langchain_core.prompt_values.StringPromptValue"
descriptionZh: "由纯文本构成的提示值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L54"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

由纯文本构成的提示值。

保存提示文本。转换为字符串时直接返回原文；转换为消息时，将原文包装为一条 [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)。

## 签名 {#signature}

~~~python
StringPromptValue(
    *args: Any,
    text: str,
    type: Literal['StringPromptValue'] = 'StringPromptValue',
) -> None
~~~

## 基类 {#extends}

[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)

## 字段 {#properties}

- <span id="member-text-0"></span>[`text`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue/text)：提示的原始文本。
- <span id="member-type-1"></span>[`type`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue/type)：仅用于序列化的类型标识。

## 方法 {#methods}

- <span id="member-get_lc_namespace-0"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue/get_lc_namespace)：获取此 LangChain 类型的序列化命名空间。
- <span id="member-to_string-1"></span>[`to_string`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue/to_string)：以字符串形式返回提示。
- <span id="member-to_messages-2"></span>[`to_messages`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue/to_messages)：将文本提示包装成一条用户消息。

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
