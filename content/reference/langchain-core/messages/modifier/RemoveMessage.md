---
source: https://reference.langchain.com/python/langchain-core/messages/modifier/RemoveMessage
title: RemoveMessage
kind: class
descriptionZh: 用于删除其他消息的消息。
qualifiedName: langchain_core.messages.modifier.RemoveMessage
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/modifier.py#L8
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于删除其他消息的消息。

## 签名 {#signature}

```python
RemoveMessage(id: str, **kwargs: Any)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="id"></span>`id` | `str` | 是 | 要删除的消息的 ID。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给消息的其他字段。 |

## 继承关系 {#extends}

- `BaseMessage`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, id: str, **kwargs: Any) -> None: ...
```

| 名称 | 类型 |
| --- | --- |
| `id` | `str` |
| `**kwargs` | `Any` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['remove']`](https://reference.langchain.com/python/langchain-core/messages/modifier/RemoveMessage/type)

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

## 相关指南 {#related-docs}

- [短期记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory)
