---
source: https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState
title: AgentState
kind: class
descriptionZh: 定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
qualifiedName: langchain.agents.middleware.types.AgentState
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L351
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 类型定义 {#signature}

```python
class AgentState(TypedDict, Generic[ResponseT]):
    messages: Required[Annotated[list[AnyMessage], add_messages]]
    jump_to: NotRequired[Annotated[JumpTo | None, EphemeralValue, PrivateStateAttr]]
    structured_response: NotRequired[Annotated[ResponseT, OmitFromInput]]
```

## 基类 {#bases}

`TypedDict` 和 `Generic[ResponseT]`。运行时状态以字典表示，键及对应类型用于定义图的状态。

## 构造 {#member-__init__-0}

构造时使用字典字面量或对应的关键字参数，`messages` 为必需字段。

## 字段 {#attributes}

### `messages` {#member-messages-0}

消息列表，使用 `add_messages` 将新的消息更新合入已有状态。

### `jump_to` {#member-jump_to-1}

可选。中间件用于改变后续执行路径的临时内部状态，也可以显式为 `None`。

### `structured_response` {#member-structured_response-2}

可选。结构化输出的类型由 `ResponseT` 表示。它不属于智能体的输入。

## 扩展状态 {#examples}

可以继承 `AgentState` 添加字段，再把类型传给 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 的 `state_schema`。下例给客户会话增加一个可选标识：

```python
from typing import NotRequired

from langchain.agents import AgentState, create_agent

class SupportState(AgentState):
    customer_id: NotRequired[str]

agent = create_agent(
    "openai:gpt-5.5",
    state_schema=SupportState,
)
```
