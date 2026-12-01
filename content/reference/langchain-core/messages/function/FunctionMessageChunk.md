---
source: https://reference.langchain.com/python/langchain-core/messages/function/FunctionMessageChunk
title: FunctionMessageChunk
kind: class
descriptionZh: 函数消息的可拼接分块，继承函数消息的名称字段。
qualifiedName: langchain_core.messages.function.FunctionMessageChunk
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/function.py#L34
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

函数消息的可拼接分块，继承函数消息的名称字段。

## 签名 {#signature}

```python
FunctionMessageChunk(
    content: str | list[str | dict[Any, Any]] | None=None,
    content_blocks: list[types.ContentBlock] | None=None,
    **kwargs: Any,
)
```

## 继承关系 {#extends}

- `FunctionMessage`
- `BaseMessageChunk`

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['FunctionMessageChunk']`](https://reference.langchain.com/python/langchain-core/messages/function/FunctionMessageChunk/type)

## 继承自 `FunctionMessage` {#inherited-from-FunctionMessage}

- <span id="inherited-FunctionMessage-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/messages/function/FunctionMessage/name)

## 继承自 `BaseMessage` {#inherited-from-BaseMessage}

- <span id="inherited-BaseMessage-content-0"></span>[`content`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/content)
- <span id="inherited-BaseMessage-additional_kwargs-1"></span>[`additional_kwargs`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/additional_kwargs)
- <span id="inherited-BaseMessage-response_metadata-2"></span>[`response_metadata`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/response_metadata)
- <span id="inherited-BaseMessage-name-3"></span>[`name`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/name)
- <span id="inherited-BaseMessage-id-4"></span>[`id`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/id)
- <span id="inherited-BaseMessage-model_config-5"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/model_config)
- <span id="inherited-BaseMessage-content_blocks-6"></span>[`content_blocks`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/content_blocks)
- <span id="inherited-BaseMessage-text-7"></span>[`text`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/text)
- <span id="inherited-BaseMessage-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/is_lc_serializable)
- <span id="inherited-BaseMessage-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/get_lc_namespace)
- <span id="inherited-BaseMessage-pretty_repr-2"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/pretty_repr)
- <span id="inherited-BaseMessage-pretty_print-3"></span>[`pretty_print()`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/pretty_print)

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-3"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)
