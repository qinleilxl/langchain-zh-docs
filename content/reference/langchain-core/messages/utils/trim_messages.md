---
source: https://reference.langchain.com/python/langchain-core/messages/utils/trim_messages
title: trim_messages
kind: function
descriptionZh: 修剪消息，使其不超过 token 上限。
qualifiedName: langchain_core.messages.utils.trim_messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L1145
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

修剪消息，使其不超过 token 上限。

`trim_messages` 可将聊天记录缩短到指定的 token 数或消息条数。

无论按哪种方式计数，如果要将修剪后的聊天记录直接传回聊天模型，结果通常应满足以下要求：

1. 聊天记录的顺序必须有效。大多数聊天模型要求记录以 `HumanMessage` 开始，或以 `SystemMessage` 开始并紧跟一条 `HumanMessage`。可设置 `start_on='human'` 来实现。另外，`ToolMessage` 通常只能出现在发出工具调用的 `AIMessage` 之后。
2. 保留较新的消息，移除较旧的消息。为此可设置 `strategy='last'`。
3. 如果原记录包含 `SystemMessage`，新的记录通常也应保留它，因为它包含对聊天模型的特殊指示。`SystemMessage` 若存在，通常就是第一条消息。为此可设置 `include_system=True`。

**说明**

下面的示例演示如何配置 `trim_messages`，使修剪结果符合上述要求。

## 签名 {#signature}

```python
def trim_messages(
    messages: Iterable[MessageLikeRepresentation] | PromptValue,
    *,
    max_tokens: int,
    token_counter: Callable[[list[BaseMessage]], int] | Callable[[BaseMessage], int] | BaseLanguageModel[Any] | Literal['approximate'],
    strategy: Literal['first', 'last']='last',
    allow_partial: bool=False,
    end_on: str | type[BaseMessage] | Sequence[str | type[BaseMessage]] | None=None,
    start_on: str | type[BaseMessage] | Sequence[str | type[BaseMessage]] | None=None,
    include_system: bool=False,
    text_splitter: Callable[[str], list[str]] | TextSplitter | None=None,
) -> list[BaseMessage]: ...
```

## 说明 {#description}

**示例：**

按 token 数修剪聊天记录：如果有 `SystemMessage`，就保留它，并确保聊天记录以 `HumanMessage` 开始，或以紧接着 `HumanMessage` 的 `SystemMessage` 开始。

```python
from langchain_core.messages import (
    AIMessage,
    HumanMessage,
    BaseMessage,
    SystemMessage,
    trim_messages,
)

messages = [
    SystemMessage("you're a good assistant, you always respond with a joke."),
    HumanMessage("i wonder why it's called langchain"),
    AIMessage(
        'Well, I guess they thought "WordRope" and "SentenceString" just '
        "didn't have the same ring to it!"
    ),
    HumanMessage("and who is harrison chasing anyways"),
    AIMessage(
        "Hmmm let me think.\n\nWhy, he's probably chasing after the last "
        "cup of coffee in the office!"
    ),
    HumanMessage("what do you call a speechless parrot"),
]

trim_messages(
    messages,
    max_tokens=45,
    strategy="last",
    token_counter=ChatOpenAI(model="gpt-5.5"),
    # Most chat models expect that chat history starts with either:
    # (1) a HumanMessage or
    # (2) a SystemMessage followed by a HumanMessage
    start_on="human",
    # Usually, we want to keep the SystemMessage
    # if it's present in the original history.
    # The SystemMessage has special instructions for the model.
    include_system=True,
    allow_partial=False,
)
```

```python
[
    SystemMessage(
        content="you're a good assistant, you always respond with a joke."
    ),
    HumanMessage(content="what do you call a speechless parrot"),
]
```

使用 `'approximate'` 估算 token 数并修剪聊天记录：

```python
trim_messages(
    messages,
    max_tokens=45,
    strategy="last",
    # Using the "approximate" shortcut for fast token counting
    token_counter="approximate",
    start_on="human",
    include_system=True,
)

# This is equivalent to using `count_tokens_approximately` directly
from langchain_core.messages.utils import count_tokens_approximately

trim_messages(
    messages,
    max_tokens=45,
    strategy="last",
    token_counter=count_tokens_approximately,
    start_on="human",
    include_system=True,
)
```

按消息条数修剪聊天记录：如果有 `SystemMessage`，就保留它，并确保聊天记录以 `HumanMessage` 开始，或以紧接着 `HumanMessage` 的 `SystemMessage` 开始。

```python
trim_messages(
    messages,
    # When `len` is passed in as the token counter function,
    # max_tokens will count the number of messages in the chat history.
    max_tokens=4,
    strategy="last",
    # Passing in `len` as a token counter function will
    # count the number of messages in the chat history.
    token_counter=len,
    # Most chat models expect that chat history starts with either:
    # (1) a HumanMessage or
    # (2) a SystemMessage followed by a HumanMessage
    start_on="human",
    # Usually, we want to keep the SystemMessage
    # if it's present in the original history.
    # The SystemMessage has special instructions for the model.
    include_system=True,
    allow_partial=False,
)
```

```python
[
    SystemMessage(
        content="you're a good assistant, you always respond with a joke."
    ),
    HumanMessage(content="and who is harrison chasing anyways"),
    AIMessage(
        content="Hmmm let me think.\n\nWhy, he's probably chasing after "
        "the last cup of coffee in the office!"
    ),
    HumanMessage(content="what do you call a speechless parrot"),
]
```

使用自定义计数函数计算每条消息的 token 数，再修剪聊天记录。

```python
messages = [
    SystemMessage("This is a 4 token text. The full message is 10 tokens."),
    HumanMessage(
        "This is a 4 token text. The full message is 10 tokens.", id="first"
    ),
    AIMessage(
        [
            {"type": "text", "text": "This is the FIRST 4 token block."},
            {"type": "text", "text": "This is the SECOND 4 token block."},
        ],
        id="second",
    ),
    HumanMessage(
        "This is a 4 token text. The full message is 10 tokens.", id="third"
    ),
    AIMessage(
        "This is a 4 token text. The full message is 10 tokens.",
        id="fourth",
    ),
]

def dummy_token_counter(messages: list[BaseMessage]) -> int:
    # treat each message like it adds 3 default tokens at the beginning
    # of the message and at the end of the message. 3 + 4 + 3 = 10 tokens
    # per message.

    default_content_len = 4
    default_msg_prefix_len = 3
    default_msg_suffix_len = 3

    count = 0
    for msg in messages:
        if isinstance(msg.content, str):
            count += (
                default_msg_prefix_len
                + default_content_len
                + default_msg_suffix_len
            )
        if isinstance(msg.content, list):
            count += (
                default_msg_prefix_len
                + len(msg.content) * default_content_len
                + default_msg_suffix_len
            )
    return count
```

保留最前面的 30 个 token，并允许保留一条消息的一部分：

```python
trim_messages(
    messages,
    max_tokens=30,
    token_counter=dummy_token_counter,
    strategy="first",
    allow_partial=True,
)
```

```python
[
    SystemMessage("This is a 4 token text. The full message is 10 tokens."),
    HumanMessage(
        "This is a 4 token text. The full message is 10 tokens.",
        id="first",
    ),
    AIMessage(
        [{"type": "text", "text": "This is the FIRST 4 token block."}],
        id="second",
    ),
]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Iterable[MessageLikeRepresentation] \| PromptValue` | 是 | 要修剪的类消息对象序列。 |
| <span id="max_tokens"></span>`max_tokens` | `int` | 是 | 修剪后的消息允许包含的最大 token 数。 |
| <span id="token_counter"></span>`token_counter` | `Callable[[list[BaseMessage]], int] \| Callable[[BaseMessage], int] \| BaseLanguageModel[Any] \| Literal['approximate']` | 是 | 用于计算单条 `BaseMessage` 或一组 `BaseMessage` 的 token 数量的函数或大语言模型。传入 `BaseLanguageModel` 时会调用 `BaseLanguageModel.get_num_tokens_from_messages()`。设为 `len` 时，统计的是聊天记录中的**消息条数**。也可以使用字符串简写 `'approximate'`，通过 `count_tokens_approximately` 快速估算 token 数。对于高频执行的代码路径，如果不要求精确计数，建议配合 `count_tokens_approximately`（或简写 `'approximate'`）使用 `trim_messages`。 |
| <span id="strategy"></span>`strategy` | `Literal['first', 'last']` | 否 | 修剪策略。`'first'` 保留开头不超过上限的 token；`'last'` 保留末尾不超过上限的 token。 默认值：`'last'`。 |
| <span id="allow_partial"></span>`allow_partial` | `bool` | 否 | 只能容纳一条消息的部分内容时，是否拆分这条消息。`strategy='last'` 时保留消息末尾的一部分；`strategy='first'` 时保留开头的一部分。 默认值：`False`。 |
| <span id="end_on"></span>`end_on` | `str \| type[BaseMessage] \| Sequence[str \| type[BaseMessage]] \| None` | 否 | 修剪结果的最后一条消息所需的类型。如果指定，忽略最后一次出现该类型的位置之后的所有消息。使用 `strategy='last'` 时，在截取末尾的 `max_tokens` 前执行；使用 `strategy='first'` 时，在截取开头的 `max_tokens` 后执行。可用字符串标识（如 `'system'`、`'human'`、`'ai'`）或 `BaseMessage` 的子类（如 `SystemMessage`、`HumanMessage`、`AIMessage`）指定。可传单个类型或类型列表。 默认值：`None`。 |
| <span id="start_on"></span>`start_on` | `str \| type[BaseMessage] \| Sequence[str \| type[BaseMessage]] \| None` | 否 | 修剪结果的第一条消息所需的类型。只应在 `strategy='last'` 时设置。指定后，忽略首次出现该类型的位置之前的所有消息。先从消息末尾保留不超过 `max_tokens` 的内容，再执行此操作。若 `include_system=True`，则不影响索引为 0 的 `SystemMessage`。可用字符串标识（如 `'system'`、`'human'`、`'ai'`）或 `BaseMessage` 的子类（如 `SystemMessage`、`HumanMessage`、`AIMessage`）指定。可传单个类型或类型列表。 默认值：`None`。 |
| <span id="include_system"></span>`include_system` | `bool` | 否 | 如果索引 `0` 处有一条 `SystemMessage`，是否保留它。只应在 `strategy="last"` 时设置。 默认值：`False`。 |
| <span id="text_splitter"></span>`text_splitter` | `Callable[[str], list[str]] \| TextSplitter \| None` | 否 | 用于拆分消息字符串内容的函数或 `langchain_text_splitters.TextSplitter` 对象。只有在 `allow_partial=True` 时才使用。`strategy='last'` 时保留拆分后靠末尾的部分；`strategy='first'` 时保留靠开头的部分。拆分器需要保留分隔符，使拆分结果可以直接拼接，得到原始文本。默认按换行符拆分。 默认值：`None`。 |

## 返回值 {#returns}

`list[BaseMessage]`

修剪后的 `BaseMessage` 列表。

## 异常 {#raises}

- `ValueError`：传入两个不兼容的参数，或指定的 `strategy` 无法识别。
