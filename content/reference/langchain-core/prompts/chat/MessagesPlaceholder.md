---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder
title: MessagesPlaceholder
kind: class
descriptionZh: 接收已经以消息列表形式提供的变量的提示模板。
qualifiedName: langchain_core.prompts.chat.MessagesPlaceholder
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L54
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

接收已经以消息列表形式提供的变量的提示模板。

用于传入消息列表的占位符。

**直接使用**

```python
from langchain_core.prompts import MessagesPlaceholder

prompt = MessagesPlaceholder("history")
prompt.format_messages()  # raises KeyError

prompt = MessagesPlaceholder("history", optional=True)
prompt.format_messages()  # returns empty list []

prompt.format_messages(
    history=[
        ("system", "You are an AI assistant."),
        ("human", "Hello!"),
    ]
)
# -> [
#     SystemMessage(content="You are an AI assistant."),
#     HumanMessage(content="Hello!"),
# ]
```

**在提示中加入聊天历史**

```python
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder

prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You are a helpful assistant."),
        MessagesPlaceholder("history"),
        ("human", "{question}"),
    ]
)
prompt.invoke(
    {
        "history": [("human", "what's 5 + 2"), ("ai", "5 + 2 is 7")],
        "question": "now multiply that by 4",
    }
)
# -> ChatPromptValue(messages=[
#     SystemMessage(content="You are a helpful assistant."),
#     HumanMessage(content="what's 5 + 2"),
#     AIMessage(content="5 + 2 is 7"),
#     HumanMessage(content="now multiply that by 4"),
# ])
```

**限制消息数量**

```python
from langchain_core.prompts import MessagesPlaceholder

prompt = MessagesPlaceholder("history", n_messages=1)

prompt.format_messages(
    history=[
        ("system", "You are an AI assistant."),
        ("human", "Hello!"),
    ]
)
# -> [
#     HumanMessage(content="Hello!"),
# ]
```

## 签名 {#signature}

```python
MessagesPlaceholder(variable_name: str, *, optional: bool=False, **kwargs: Any)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="variable_name"></span>`variable_name` | `str` | 是 | 用于传入消息的变量名。 |
| <span id="optional"></span>`optional` | `bool` | 否 | 在调用 `format_messages` 时是否可以省略此变量。若为 `True`，不传参数也可调用并返回空列表。若为 `False`，则必须传入名为 `variable_name` 的参数，即使其值是空列表。 默认值：`False`。 |

## 继承关系 {#extends}

- `BaseMessagePromptTemplate`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, variable_name: str, *, optional: bool=False, **kwargs: Any) -> None: ...
```

| 名称 | 类型 |
| --- | --- |
| `variable_name` | `str` |
| `optional` | `bool` |
| `**kwargs` | `Any` |

## 属性 {#properties}

- <span id="member-variable_name-0"></span>[`variable_name: str`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder/variable_name)：用于传入消息的变量名。
- <span id="member-optional-1"></span>[`optional: bool`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder/optional)：在调用 `format_messages` 时是否可以省略此变量。
- <span id="member-n_messages-2"></span>[`n_messages: PositiveInt | None`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder/n_messages)：最多保留的消息数量。
- <span id="member-input_variables-3"></span>[`input_variables: list[str]`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder/input_variables)：此提示模板所需的输入变量。

## 方法 {#methods}

- <span id="member-format_messages-0"></span>[`format_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder/format_messages)：使用关键字参数格式化消息。
- <span id="member-pretty_repr-1"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder/pretty_repr)：便于阅读的表示形式。

## 继承自 `BaseMessagePromptTemplate` {#inherited-from-BaseMessagePromptTemplate}

- <span id="inherited-BaseMessagePromptTemplate-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/is_lc_serializable)：此类可序列化，因此返回 `True`。
- <span id="inherited-BaseMessagePromptTemplate-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="inherited-BaseMessagePromptTemplate-aformat_messages-2"></span>[`aformat_messages()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/aformat_messages)：使用关键字参数异步格式化消息。
- <span id="inherited-BaseMessagePromptTemplate-pretty_print-3"></span>[`pretty_print()`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate/pretty_print)：打印便于阅读的表示形式。

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造函数的参数名映射到密钥 ID。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：序列化关键字参数时应包含的属性名列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：此类是否支持序列化？
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回这个类用于序列化的唯一标识符。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：序列化一个标记为「未实现」的对象。
