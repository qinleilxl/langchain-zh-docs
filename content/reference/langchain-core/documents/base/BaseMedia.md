---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/documents/base/BaseMedia"
title: "BaseMedia"
qualifiedName: "langchain_core.documents.base.BaseMedia"
descriptionZh: "检索与数据处理流程所用内容的基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L34"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检索与数据处理流程所用内容的基类。

为需要存储、索引或搜索的内容提供通用字段。

**说明**

对于**聊天消息**中的多模态内容（发送给大语言模型或由其返回的图像、音频等），请使用 `langchain.messages` 的内容块。

## 签名 {#signature}

```python
BaseMedia(*args: Any, **kwargs: Any)
```

## 继承关系 {#extends}

- `Serializable`

`id` 和 `metadata` 均可通过关键字传入。未指定元数据时，每个实例使用独立的空字典。

## 属性 {#properties}

- <span id="member-id-0"></span>[`id`](https://reference.langchain.com/python/langchain-core/documents/base/BaseMedia/id)：文档的可选标识符。
- <span id="member-metadata-1"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/documents/base/BaseMedia/metadata)：与内容关联的任意元数据。

## 继承的成员 {#inherited-members}

### `Serializable`

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-3"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)
