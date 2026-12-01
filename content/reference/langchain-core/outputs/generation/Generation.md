---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/outputs/generation/Generation"
title: "Generation"
qualifiedName: "langchain_core.outputs.generation.Generation"
descriptionZh: "文本生成模型的一条输出。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/generation.py#L11"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

文本生成模型的一条输出。

表示传统文本生成模型的响应：模型接收字符串，返回普通文本，而非结构化聊天消息。聊天模型使用子类 [`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)；内部结果最终汇入 [`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)，聊天模型的返回值再转换成 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)。

## 签名 {#signature}

~~~python
Generation(
    *args: Any,
    text: str,
    generation_info: dict[str, Any] | None = None,
    type: Literal['Generation'] = 'Generation',
) -> None
~~~

## 基类 {#extends}

[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)

## 字段 {#properties}

- <span id="member-text-0"></span>[`text`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/text)：生成的文本。
- <span id="member-generation_info-1"></span>[`generation_info`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/generation_info)：提供商返回的原始响应信息。
- <span id="member-type-2"></span>[`type`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/type)：仅用于序列化的类型标识。

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/is_lc_serializable)：声明此类型可由 LangChain 序列化。
- <span id="member-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/get_lc_namespace)：获取此 LangChain 类型的序列化命名空间。

## 继承自 `Serializable` {#inherited-serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：从构造参数名到密钥 ID 的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：在序列化后的关键字参数中包含的属性。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：定义 Pydantic 模型的配置。
- <span id="inherited-Serializable-lc_id-0"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回用于序列化的唯一类标识。
- <span id="inherited-Serializable-to_json-1"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON 兼容结构。
- <span id="inherited-Serializable-to_json_not_implemented-2"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：返回表示未实现序列化的 JSON 兼容结构。

## 相关文档 {#related-docs}

- [LangChain 的 Redis 缓存集成](https://docs.langchain.com/oss/python/integrations/caches/redis_llm_caching)
