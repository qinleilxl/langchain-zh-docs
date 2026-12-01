---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration"
title: "ChatGeneration"
qualifiedName: "langchain_core.outputs.chat_generation.ChatGeneration"
descriptionZh: "聊天模型的一条生成结果。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/chat_generation.py#L17"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

聊天模型的一条生成结果。

继承自 [`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)，表示生成聊天消息的模型所返回的一条结果。结构化消息存放在 `message` 中，通常为 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)。文本字段根据消息内容自动填充。

通过 Runnable 接口调用聊天模型时，通常直接使用返回的 `AIMessage`；从回调中读取模型原始结果时，使用 [`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)。

## 签名 {#signature}

~~~python
ChatGeneration(
    *args: Any,
    text: str = '',
    generation_info: dict[str, Any] | None = None,
    type: Literal['ChatGeneration'] = 'ChatGeneration',
    message: BaseMessage,
) -> None
~~~

## 基类 {#extends}

[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)

## 字段 {#properties}

- <span id="member-text-0"></span>[`text`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration/text)：模型输出消息中的文本。
- <span id="member-message-1"></span>[`message`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration/message)：聊天模型输出的消息。
- <span id="member-type-2"></span>[`type`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration/type)：仅用于序列化的类型标识。

## 方法 {#methods}

- <span id="member-set_text-0"></span>[`set_text`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration/set_text)：将消息中的文本写入生成结果。

## 继承自 `Generation` {#inherited-generation}

- <span id="inherited-Generation-generation_info-0"></span>[`generation_info`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/generation_info)：提供商返回的原始响应信息。
- <span id="inherited-Generation-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/is_lc_serializable)：声明此类型可由 LangChain 序列化。
- <span id="inherited-Generation-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/get_lc_namespace)：获取此 LangChain 类型的序列化命名空间。

## 继承自 `Serializable` {#inherited-serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：从构造参数名到密钥 ID 的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：在序列化后的关键字参数中包含的属性。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：定义 Pydantic 模型的配置。
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：判断类是否支持 LangChain 序列化。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：返回此类的 LangChain 序列化命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回用于序列化的唯一类标识。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON 兼容结构。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：返回表示未实现序列化的 JSON 兼容结构。
