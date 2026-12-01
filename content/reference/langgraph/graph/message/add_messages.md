---
source: https://reference.langchain.com/python/langgraph/graph/message/add_messages
title: add_messages
kind: function
descriptionZh: 合并消息列表，并按消息 ID 更新已有消息。
qualifiedName: langgraph.graph.message.add_messages
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/message.py#L63
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

合并两个消息列表，如果 ID 相同则用新消息更新已有消息。

默认情况下，消息状态只追加，不覆盖。唯一例外是新消息与已有消息的 ID 相同。

## 签名 {#signature}

```python
add_messages(
    left: Messages,
    right: Messages,
    *,
    format: Literal['langchain-openai'] | None = None,
) -> Messages
```

## 说明 {#description}

**基本用法：**

```python
from langchain_core.messages import AIMessage, HumanMessage

msgs1 = [HumanMessage(content="Hello", id="1")]
msgs2 = [AIMessage(content="Hi there!", id="2")]
add_messages(msgs1, msgs2)
# [HumanMessage(content='Hello', id='1'), AIMessage(content='Hi there!', id='2')]
```

**覆盖已有消息：**

```python
msgs1 = [HumanMessage(content="Hello", id="1")]
msgs2 = [HumanMessage(content="Hello again", id="1")]
add_messages(msgs1, msgs2)
# [HumanMessage(content='Hello again', id='1')]
```

**在 StateGraph 中使用：**

```python
from typing import Annotated
from typing_extensions import TypedDict
from langgraph.graph import StateGraph

class State(TypedDict):
    messages: Annotated[list, add_messages]

builder = StateGraph(State)
builder.add_node("chatbot", lambda state: {"messages": [("assistant", "Hello")]})
builder.set_entry_point("chatbot")
builder.set_finish_point("chatbot")
graph = builder.compile()
graph.invoke({})
# {'messages': [AIMessage(content='Hello', id=...)]}
```

**使用 OpenAI 消息格式：**

```python
from typing import Annotated
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, add_messages

class State(TypedDict):
    messages: Annotated[list, add_messages(format="langchain-openai")]

def chatbot_node(state: State) -> list:
    return {
        "messages": [
            {
                "role": "user",
                "content": [
                    {
                        "type": "text",
                        "text": "Here's an image:",
                        "cache_control": {"type": "ephemeral"},
                    },
                    {
                        "type": "image",
                        "source": {
                            "type": "base64",
                            "media_type": "image/jpeg",
                            "data": "1234",
                        },
                    },
                ],
            },
        ]
    }

builder = StateGraph(State)
builder.add_node("chatbot", chatbot_node)
builder.set_entry_point("chatbot")
builder.set_finish_point("chatbot")
graph = builder.compile()
graph.invoke({"messages": []})
# {
#     'messages': [
#         HumanMessage(
#             content=[
#                 {"type": "text", "text": "Here's an image:"},
#                 {
#                     "type": "image_url",
#                     "image_url": {"url": "data:image/jpeg;base64,1234"},
#                 },
#             ],
#         ),
#     ]
# }
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `left` | `Messages` | 是 | 作为合并基础的 `Messages` 列表。 |
| `right` | `Messages` | 是 | 要合并到基础列表中的 `Messages` 列表，或一条 `Message`。 |
| `format` | `Literal['langchain-openai'] \| None` | 否 | 返回消息所用的格式。为 `None` 时，原样返回 `Messages`。为 `langchain-openai` 时，返回符合 OpenAI 消息内容格式的 `BaseMessage` 对象：内容可以是字符串、`'text'` 内容块或 `'image_url'` 内容块，工具响应各自作为 `ToolMessage` 返回。**使用条件：**需要安装 `langchain-core>=0.3.11`（默认值：`None`）。 |

## 返回值 {#returns}

`Messages`

返回新列表，其中已将 `right` 中的消息合并到 `left`。
