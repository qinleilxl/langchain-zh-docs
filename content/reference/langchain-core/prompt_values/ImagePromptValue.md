---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/ImagePromptValue"
title: "ImagePromptValue"
qualifiedName: "langchain_core.prompt_values.ImagePromptValue"
descriptionZh: "用图像 URL 表示的提示值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L135"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用图像 URL 表示的提示值。

使用 [`ImageURL`](https://reference.langchain.com/python/langchain-core/prompt_values/ImageURL) 保存图像地址或编码后的图像数据。转换为字符串时读取 `url`；转换为消息时，把整个图像字典放入一条 [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage) 中。构造此对象时，Pydantic 会校验 `image_url` 的字段类型；如果传入 `detail`，只接受 `"auto"`、`"low"` 或 `"high"`。

## 签名 {#signature}

~~~python
ImagePromptValue(
    *args: Any,
    image_url: ImageURL,
    type: Literal['ImagePromptValue'] = 'ImagePromptValue',
) -> None
~~~

## 基类 {#extends}

[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)

## 字段 {#properties}

- <span id="member-image_url-0"></span>[`image_url`](https://reference.langchain.com/python/langchain-core/prompt_values/ImagePromptValue/image_url)：图像 URL 及其相关信息。
- <span id="member-type-1"></span>[`type`](https://reference.langchain.com/python/langchain-core/prompt_values/ImagePromptValue/type)：仅用于序列化的类型标识。

## 方法 {#methods}

- <span id="member-to_string-0"></span>[`to_string`](https://reference.langchain.com/python/langchain-core/prompt_values/ImagePromptValue/to_string)：以字符串形式返回提示中的图像 URL。
- <span id="member-to_messages-1"></span>[`to_messages`](https://reference.langchain.com/python/langchain-core/prompt_values/ImagePromptValue/to_messages)：将图像提示转换为消息列表。

## 继承自 `PromptValue` {#inherited-promptvalue}

- <span id="inherited-PromptValue-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/is_lc_serializable)：声明此类型可由 LangChain 序列化。
- <span id="inherited-PromptValue-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/get_lc_namespace)：获取此 LangChain 类型的序列化命名空间。

## 继承自 `Serializable` {#inherited-serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：从构造参数名到密钥 ID 的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：在序列化后的关键字参数中包含的属性。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：定义 Pydantic 模型的配置。
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：判断类是否支持 LangChain 序列化。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：返回此类的 LangChain 序列化命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回用于序列化的唯一类标识。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON 兼容结构。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：返回表示未实现序列化的 JSON 兼容结构。
