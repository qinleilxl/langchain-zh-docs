---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/ChatMessagePromptTemplate
title: ChatMessagePromptTemplate
kind: class
descriptionZh: 聊天消息提示模板。
qualifiedName: langchain_core.prompts.chat.ChatMessagePromptTemplate
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L355
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

聊天消息提示模板。

## 签名 {#signature}

```python
ChatMessagePromptTemplate(*args: Any, **kwargs: Any)
```

## 继承关系 {#extends}

- `BaseStringMessagePromptTemplate`

## 属性 {#properties}

- <span id="member-role-0"></span>[`role: str`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatMessagePromptTemplate/role)：指定聊天消息的角色名称。

## 方法 {#methods}

- <span id="member-format-0"></span>[`format()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatMessagePromptTemplate/format)：格式化提示模板。
- <span id="member-aformat-1"></span>[`aformat()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatMessagePromptTemplate/aformat)：异步格式化提示模板。

## 继承自 `BaseStringMessagePromptTemplate` {#inherited-from-BaseStringMessagePromptTemplate}

- <span id="inherited-BaseStringMessagePromptTemplate-prompt-0"></span>[`prompt: StringPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate/prompt)：用于构造消息的字符串提示模板。
- <span id="inherited-BaseStringMessagePromptTemplate-additional_kwargs-1"></span>[`additional_kwargs: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate/additional_kwargs)：传给提示模板的其他关键字参数。
- <span id="inherited-BaseStringMessagePromptTemplate-input_variables-2"></span>[`input_variables: list[str]`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate/input_variables)：此提示模板所需的输入变量。
- <span id="inherited-BaseStringMessagePromptTemplate-from_template-0"></span>[`from_template()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate/from_template)：从字符串模板创建此类的实例。
- <span id="inherited-BaseStringMessagePromptTemplate-from_template_file-1"></span>[`from_template_file()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate/from_template_file)：从模板文件创建此类的实例。
- <span id="inherited-BaseStringMessagePromptTemplate-format_messages-2"></span>[`format_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate/format_messages)：使用关键字参数格式化消息。
- <span id="inherited-BaseStringMessagePromptTemplate-aformat_messages-3"></span>[`aformat_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate/aformat_messages)：使用关键字参数异步格式化消息。
- <span id="inherited-BaseStringMessagePromptTemplate-pretty_repr-4"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate/pretty_repr)：便于阅读的表示形式。

## 继承自 `BaseMessagePromptTemplate` {#inherited-from-BaseMessagePromptTemplate}

- <span id="inherited-BaseMessagePromptTemplate-input_variables-0"></span>[`input_variables: list[str]`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/input_variables)：此提示模板所需的输入变量。
- <span id="inherited-BaseMessagePromptTemplate-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/is_lc_serializable)：此类可序列化，因此返回 `True`。
- <span id="inherited-BaseMessagePromptTemplate-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="inherited-BaseMessagePromptTemplate-format_messages-2"></span>[`format_messages()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/format_messages)：使用关键字参数格式化消息。
- <span id="inherited-BaseMessagePromptTemplate-aformat_messages-3"></span>[`aformat_messages()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/aformat_messages)：使用关键字参数异步格式化消息。
- <span id="inherited-BaseMessagePromptTemplate-pretty_repr-4"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/pretty_repr)：便于阅读的表示形式。
- <span id="inherited-BaseMessagePromptTemplate-pretty_print-5"></span>[`pretty_print()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/pretty_print)：打印便于阅读的表示形式。

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造函数的参数名映射到密钥 ID。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：序列化关键字参数时应包含的属性名列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：此类是否支持序列化？
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回这个类用于序列化的唯一标识符。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：序列化一个标记为「未实现」的对象。
