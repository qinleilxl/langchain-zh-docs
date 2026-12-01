---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk"
title: "ChatGenerationChunk"
qualifiedName: "langchain_core.outputs.chat_generation.ChatGenerationChunk"
descriptionZh: "聊天模型生成结果的可拼接分块。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/chat_generation.py#L77"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

聊天模型生成结果的可拼接分块。

继承自 [`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)。可用 `+` 拼接另一块，或按顺序拼接一组 `ChatGenerationChunk`。拼接时合并消息内容和生成元数据，返回新分块。也可以调用 [`merge_chat_generation_chunks`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/merge_chat_generation_chunks) 合并分块列表。

如果右操作数既不是一个 `ChatGenerationChunk`，也不是只含该类型实例的列表，则抛出 `TypeError`。

## 签名 {#signature}

~~~python
ChatGenerationChunk(
    *args: Any,
    text: str = '',
    generation_info: dict[str, Any] | None = None,
    type: Literal['ChatGenerationChunk'] = 'ChatGenerationChunk',
    message: BaseMessageChunk,
) -> None
~~~

## 基类 {#extends}

[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)

## 字段 {#properties}

- <span id="member-message-0"></span>[`message`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk/message)：聊天模型输出的消息分块。
- <span id="member-type-1"></span>[`type`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk/type)：仅用于序列化的类型标识。

## 继承自 `ChatGeneration` {#inherited-chatgeneration}

- <span id="inherited-ChatGeneration-text-0"></span>[`text`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration/text)：模型输出消息中的文本。
- <span id="inherited-ChatGeneration-set_text-0"></span>[`set_text`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration/set_text)：将消息中的文本写入生成结果。

## 继承自 `Generation` {#inherited-generation}

- <span id="inherited-Generation-text-0"></span>[`text`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/text)：生成的文本。
- <span id="inherited-Generation-generation_info-1"></span>[`generation_info`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/generation_info)：提供商返回的原始响应信息。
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
