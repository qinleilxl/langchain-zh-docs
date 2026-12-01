---
source: https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate
title: BaseMessagePromptTemplate
kind: class
descriptionZh: 消息提示模板的基类。
qualifiedName: langchain_core.prompts.message.BaseMessagePromptTemplate
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/message.py#L16
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

消息提示模板的基类。

## 签名 {#signature}

```python
BaseMessagePromptTemplate(*args: Any, **kwargs: Any)
```

## 继承关系 {#extends}

- `Serializable`
- `ABC`

## 属性 {#properties}

- <span id="member-input_variables-0"></span>[`input_variables: list[str]`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/input_variables)：此提示模板所需的输入变量。

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/is_lc_serializable)：此类可序列化，因此返回 `True`。
- <span id="member-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="member-format_messages-2"></span>[`format_messages()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/format_messages)：使用关键字参数格式化消息。
- <span id="member-aformat_messages-3"></span>[`aformat_messages()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/aformat_messages)：使用关键字参数异步格式化消息。
- <span id="member-pretty_repr-4"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/pretty_repr)：便于阅读的表示形式。
- <span id="member-pretty_print-5"></span>[`pretty_print()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/pretty_print)：打印便于阅读的表示形式。

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造函数的参数名映射到密钥 ID。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：序列化关键字参数时应包含的属性名列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-lc_id-0"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回这个类用于序列化的唯一标识符。
- <span id="inherited-Serializable-to_json-1"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-2"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：序列化一个标记为「未实现」的对象。

## 相关指南 {#related-docs}

- [`MESSAGE_COERCION_FAILURE`（无法转换为消息格式）](https://docs.langchain.com/oss/python/langchain/errors/MESSAGE_COERCION_FAILURE)
