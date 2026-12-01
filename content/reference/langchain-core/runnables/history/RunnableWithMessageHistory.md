---
source: https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory
title: RunnableWithMessageHistory
kind: class
descriptionZh: 为另一个 `Runnable` 管理聊天消息历史的可运行组件。
qualifiedName: langchain_core.runnables.history.RunnableWithMessageHistory
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/history.py#L40
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为另一个 `Runnable` 管理聊天消息历史的可运行组件。

聊天消息历史是一组表示会话内容的消息。

`RunnableWithMessageHistory` 包装另一个 `Runnable`，负责读取并更新它的聊天消息历史。

被包装组件支持的输入、输出格式见下文。

调用 `RunnableWithMessageHistory` 时，配置中必须包含聊天消息历史工厂所需的参数。

默认情况下，`Runnable` 需要一个名为 `session_id` 的字符串配置参数。此参数用于创建聊天消息历史，或查找与该 ID 对应的既有历史记录。

在默认情况下，调用方式如下：

`with_history.invoke(..., config={"configurable": {"session_id": "bar"}})`。其中配置的格式为 `{"configurable": {"session_id": "<SESSION_ID>"}}`。

可以给 `history_factory_config` 传入一组 `ConfigurableFieldSpec` 对象来定制配置（见下方示例）。

示例使用内存中的聊天消息历史，便于试用和观察结果。

在生产场景，应使用可持久化的聊天消息历史实现，例如 `RedisChatMessageHistory`。

示例：用内存实现保存聊天消息历史，便于测试。

```python
from operator import itemgetter

from langchain_openai.chat_models import ChatOpenAI

from langchain_core.chat_history import BaseChatMessageHistory
from langchain_core.documents import Document
from langchain_core.messages import BaseMessage, AIMessage
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from pydantic import BaseModel, Field
from langchain_core.runnables import (
    RunnableLambda,
    ConfigurableFieldSpec,
    RunnablePassthrough,
)
from langchain_core.runnables.history import RunnableWithMessageHistory

class InMemoryHistory(BaseChatMessageHistory, BaseModel):
    """In memory implementation of chat message history."""

    messages: list[BaseMessage] = Field(default_factory=list)

    def add_messages(self, messages: list[BaseMessage]) -> None:
        """Add a list of messages to the store"""
        self.messages.extend(messages)

    def clear(self) -> None:
        self.messages = []

# Here we use a global variable to store the chat message history.
# This will make it easier to inspect it to see the underlying results.
store = {}

def get_by_session_id(session_id: str) -> BaseChatMessageHistory:
    if session_id not in store:
        store[session_id] = InMemoryHistory()
    return store[session_id]

history = get_by_session_id("1")
history.add_message(AIMessage(content="hello"))
print(store)  # noqa: T201

```

示例：被包装的 `Runnable` 接受字典输入。

```python
from typing import Optional

from langchain_anthropic import ChatAnthropic
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.runnables.history import RunnableWithMessageHistory

prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You're an assistant who's good at {ability}"),
        MessagesPlaceholder(variable_name="history"),
        ("human", "{question}"),
    ]
)

chain = prompt | ChatAnthropic(model="claude-sonnet-5")

chain_with_history = RunnableWithMessageHistory(
    chain,
    # Uses the get_by_session_id function defined in the example
    # above.
    get_by_session_id,
    input_messages_key="question",
    history_messages_key="history",
)

print(
    chain_with_history.invoke(  # noqa: T201
        {"ability": "math", "question": "What does cosine mean?"},
        config={"configurable": {"session_id": "foo"}},
    )
)

# Uses the store defined in the example above.
print(store)  # noqa: T201

print(
    chain_with_history.invoke(  # noqa: T201
        {"ability": "math", "question": "What's its inverse"},
        config={"configurable": {"session_id": "foo"}},
    )
)

print(store)  # noqa: T201
```

示例：会话工厂接收两个参数 `user_id` 和 `conversation_id`。

```python
store = {}

def get_session_history(
    user_id: str, conversation_id: str
) -> BaseChatMessageHistory:
    if (user_id, conversation_id) not in store:
        store[(user_id, conversation_id)] = InMemoryHistory()
    return store[(user_id, conversation_id)]

prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You're an assistant who's good at {ability}"),
        MessagesPlaceholder(variable_name="history"),
        ("human", "{question}"),
    ]
)

chain = prompt | ChatAnthropic(model="claude-sonnet-5")

with_message_history = RunnableWithMessageHistory(
    chain,
    get_session_history=get_session_history,
    input_messages_key="question",
    history_messages_key="history",
    history_factory_config=[
        ConfigurableFieldSpec(
            id="user_id",
            annotation=str,
            name="User ID",
            description="Unique identifier for the user.",
            default="",
            is_shared=True,
        ),
        ConfigurableFieldSpec(
            id="conversation_id",
            annotation=str,
            name="Conversation ID",
            description="Unique identifier for the conversation.",
            default="",
            is_shared=True,
        ),
    ],
)

with_message_history.invoke(
    {"ability": "math", "question": "What does cosine mean?"},
    config={"configurable": {"user_id": "123", "conversation_id": "1"}},
)
```

## 签名 {#signature}

```python
class RunnableWithMessageHistory(RunnableBindingBase[Any, Any]):
    ...

def RunnableWithMessageHistory(self, runnable: Runnable[list[BaseMessage], str | BaseMessage | MessagesOrDictWithMessages] | Runnable[dict[str, Any], str | BaseMessage | MessagesOrDictWithMessages] | LanguageModelLike, get_session_history: GetSessionHistoryCallable, *, input_messages_key: str | None=None, output_messages_key: str | None=None, history_messages_key: str | None=None, history_factory_config: Sequence[ConfigurableFieldSpec] | None=None, **kwargs: Any) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="runnable"></span>`runnable` | `Runnable[list[BaseMessage], str \| BaseMessage \| MessagesOrDictWithMessages] \| Runnable[dict[str, Any], str \| BaseMessage \| MessagesOrDictWithMessages] \| LanguageModelLike` | 是 | 要包装的底层 `Runnable`。输入必须是下列之一：① `BaseMessage` 列表；② 一个键保存所有消息的字典；③ 用一个键保存当前输入字符串或消息、另一个键保存历史消息的字典。如果当前输入键的值是字符串，会在历史中视为 `HumanMessage`。输出必须是下列之一：① 可视为 `AIMessage` 的字符串；② 一个 `BaseMessage` 或消息序列；③ 用一个键保存 `BaseMessage` 或消息序列的字典。 |
| <span id="get_session_history"></span>`get_session_history` | `GetSessionHistoryCallable` | 是 | 返回新 `BaseChatMessageHistory` 的函数。它可以接收一个字符串参数 `session_id`，或接收与 `session_history_config_specs` 键匹配的关键字参数，两种方式都返回相应的历史实例。下面列出了两种签名示例。 |
| <span id="input_messages_key"></span>`input_messages_key` | `str \| None` | 否 | 如果底层可运行组件接受字典输入，则必须指定此项。 默认值：`None`。 |
| <span id="output_messages_key"></span>`output_messages_key` | `str \| None` | 否 | 如果底层可运行组件返回字典，则必须指定此项。 默认值：`None`。 |
| <span id="history_messages_key"></span>`history_messages_key` | `str \| None` | 否 | 如果底层可运行组件接受字典输入，且需要一个单独的键保存历史消息，则必须指定此项。 默认值：`None`。 |
| <span id="history_factory_config"></span>`history_factory_config` | `Sequence[ConfigurableFieldSpec] \| None` | 否 | 配置应传给聊天历史工厂的字段。详见 `ConfigurableFieldSpec`。指定这些字段后，可以给 `get_session_history` 工厂传入多个配置键。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给父类 `RunnableBindingBase` 构造函数的其他关键字参数。 |

## 继承关系 {#extends}

- `RunnableBindingBase[Any, Any]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, runnable: Runnable[list[BaseMessage], str | BaseMessage | MessagesOrDictWithMessages] | Runnable[dict[str, Any], str | BaseMessage | MessagesOrDictWithMessages] | LanguageModelLike, get_session_history: GetSessionHistoryCallable, *, input_messages_key: str | None=None, output_messages_key: str | None=None, history_messages_key: str | None=None, history_factory_config: Sequence[ConfigurableFieldSpec] | None=None, **kwargs: Any) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `runnable` | `Runnable[list[BaseMessage], str \| BaseMessage \| MessagesOrDictWithMessages] \| Runnable[dict[str, Any], str \| BaseMessage \| MessagesOrDictWithMessages] \| LanguageModelLike` |
| `get_session_history` | `GetSessionHistoryCallable` |
| `input_messages_key` | `str \| None` |
| `output_messages_key` | `str \| None` |
| `history_messages_key` | `str \| None` |
| `history_factory_config` | `Sequence[ConfigurableFieldSpec] \| None` |
| `kwargs` | `Any` |

## 属性 {#properties}

- <span id="member-get_session_history-0"></span>[`get_session_history`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/get_session_history)
- <span id="member-input_messages_key-1"></span>[`input_messages_key`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/input_messages_key)
- <span id="member-output_messages_key-2"></span>[`output_messages_key`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/output_messages_key)
- <span id="member-history_messages_key-3"></span>[`history_messages_key`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/history_messages_key)
- <span id="member-history_factory_config-4"></span>[`history_factory_config`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/history_factory_config)
- <span id="member-config_specs-5"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/config_specs)
- <span id="member-OutputType-6"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/OutputType)

## 方法 {#methods}

- <span id="member-get_input_schema-0"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/get_input_schema)
- <span id="member-get_output_schema-1"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/get_output_schema)

## 继承的成员 {#inherited-members}

- <span id="inherited-RunnableBindingBase-bound-0"></span>[`bound`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/bound)：此包装器把调用委托给该底层 `Runnable`。
- <span id="inherited-RunnableBindingBase-kwargs-1"></span>[`kwargs`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/kwargs)：运行时传给底层 `Runnable` 的关键字参数。
- <span id="inherited-RunnableBindingBase-config-2"></span>[`config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config)：要绑定到底层 `Runnable` 的配置。
- <span id="inherited-RunnableBindingBase-config_factories-3"></span>[`config_factories`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config_factories)：要绑定到底层 `Runnable` 的配置工厂。
- <span id="inherited-RunnableBindingBase-custom_input_type-4"></span>[`custom_input_type`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/custom_input_type)：使用自定义类型覆盖底层 `Runnable` 的输入类型。
- <span id="inherited-RunnableBindingBase-custom_output_type-5"></span>[`custom_output_type`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/custom_output_type)：使用自定义类型覆盖底层 `Runnable` 的输出类型。
- <span id="inherited-RunnableBindingBase-model_config-6"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/model_config)
- <span id="inherited-RunnableBindingBase-InputType-7"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/InputType)
- <span id="inherited-RunnableBindingBase-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_name)
- <span id="inherited-RunnableBindingBase-get_graph-1"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_graph)
- <span id="inherited-RunnableBindingBase-is_lc_serializable-2"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/is_lc_serializable)：此类可以序列化，因此返回 `True`。
- <span id="inherited-RunnableBindingBase-get_lc_namespace-3"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="inherited-RunnableBindingBase-invoke-4"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/invoke)
- <span id="inherited-RunnableBindingBase-ainvoke-5"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/ainvoke)
- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：构造函数参数名到密钥标识符的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：应纳入序列化关键字参数的属性名称列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)
- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：`Runnable` 的名称，用于调试和追踪。
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)：输入类型。
- <span id="inherited-Runnable-input_schema-2"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：此 `Runnable` 所接受的输入类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-output_schema-3"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)
- <span id="inherited-RunnableBindingBase-batch-6"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/batch)
- <span id="inherited-RunnableBindingBase-abatch-7"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/abatch)
- <span id="inherited-RunnableBindingBase-batch_as_completed-8"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/batch_as_completed)
- <span id="inherited-RunnableBindingBase-abatch_as_completed-9"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/abatch_as_completed)
- <span id="inherited-RunnableBindingBase-stream-10"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/stream)
- <span id="inherited-RunnableBindingBase-astream-11"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/astream)
- <span id="inherited-RunnableBindingBase-stream_events-12"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/stream_events)：合并已绑定的关键字参数，再把 `stream_events` 调用转发给被绑定的组件。
- <span id="inherited-RunnableBindingBase-astream_events-13"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/astream_events)：合并已绑定的关键字参数，再把 `astream_events` 调用转发给被绑定的组件。
- <span id="inherited-RunnableBindingBase-transform-14"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/transform)
- <span id="inherited-RunnableBindingBase-atransform-15"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/atransform)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：为可运行组件设置可在运行时选择的备选项。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回序列化时用于标识此类的唯一标识符。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将此对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：将表示“不支持序列化”的对象序列化。
- <span id="inherited-Runnable-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取 `Runnable` 的名称。
- <span id="inherited-Runnable-get_input_jsonschema-1"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取表示 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_jsonschema-2"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取表示 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-3"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：此 `Runnable` 所接受的配置类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-get_config_jsonschema-4"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取表示此 `Runnable` 配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-5"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：将此 `Runnable` 表示为图并返回。
- <span id="inherited-Runnable-get_prompts-6"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示模板列表。
- <span id="inherited-Runnable-pipe-7"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将多个 `Runnable` 串联起来。
- <span id="inherited-Runnable-pick-8"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的 `dict` 中选取键。
- <span id="inherited-Runnable-assign-9"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：为此 `Runnable` 输出的 `dict` 添加字段。
- <span id="inherited-Runnable-invoke-10"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-ainvoke-11"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-batch-12"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认使用线程池执行器并发调用 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-13"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并发调用 `invoke`。
- <span id="inherited-Runnable-abatch-14"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认通过 `asyncio.gather` 并发运行 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-15"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并发调用 `ainvoke`。
- <span id="inherited-Runnable-stream-16"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)：`stream` 的默认实现调用 `invoke`。
- <span id="inherited-Runnable-astream-17"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)：`astream` 的默认实现调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-18"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-astream_events-19"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-20"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-21"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入流转换成输出流。
- <span id="inherited-Runnable-atransform-22"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入流转换成输出流。
- <span id="inherited-Runnable-bind-23"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-24"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-25"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-26"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-27"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-28"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-29"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-30"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-31"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

自 1.3.3 起弃用，计划在 2.0.0 中移除。请改用 LangGraph 内置的持久化机制。

## 历史工厂签名示例 {#history-factory-examples}

传入按会话 ID 获取历史的工厂：

```python
def get_session_history(
    session_id: str, *, user_id: str | None = None
) -> BaseChatMessageHistory: ...
```

也可以按配置字段指定多个键：

```python
def get_session_history(
    *,
    user_id: str,
    thread_id: str,
) -> BaseChatMessageHistory: ...
```
