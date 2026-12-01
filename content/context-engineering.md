---
title: Context engineering in agents
titleZh: 智能体的上下文工程
descriptionZh: 为智能体选择合适的提示词、消息、工具、上下文和状态。
status: translated
source: https://docs.langchain.com/oss/python/langchain/context-engineering
---

# 智能体的上下文工程

## 概述 {#overview}

构建智能体或其他 LLM 应用的难点，是让它足够可靠。原型可能运行正常，到了实际环境却常常出问题。

### 为什么智能体会失败？ {#why-do-agents-fail}

智能体失败时，通常是内部的 LLM 调用采取了错误行动，或者没有按预期执行。LLM 失败通常有两个原因：

1. 底层 LLM 的能力不足。
2. 没有将合适的上下文传给 LLM。

智能体不可靠，更多时候是第二个原因造成的。

**上下文工程**就是以合适的格式为 LLM 提供完成任务所需的信息和工具。这是 AI 工程师的首要工作。缺少合适的上下文是提高智能体可靠性的主要障碍，而 LangChain 的智能体抽象就是为方便进行上下文工程而设计的。

> [!TIP]
>
> 初次接触上下文工程？从[概念概述](https://docs.langchain.com/oss/python/concepts/context.md)开始，了解上下文有哪些类型，以及何时使用它们。

### 智能体循环 {#the-agent-loop}

典型的智能体循环有两个主要步骤：

1. **调用模型**：将提示词和可用工具传给 LLM，得到一条回复或执行工具的请求。
2. **执行工具**：执行 LLM 请求调用的工具，并返回结果。

![智能体核心循环](/assets/diagrams/core_agent_loop.zh.svg)

这一循环持续运行，直到 LLM 决定结束。

### 可控制的环节 {#what-you-can-control}

要构建可靠的智能体，既要控制循环中每一步的行为，也要控制各步骤之间发生的事。

| 上下文类型 | 控制范围 | 临时还是持久 |
| - | - | - |
| **[模型上下文](#model-context)** | 模型调用的输入，例如指令、消息历史、工具、响应格式 | 临时 |
| **[工具上下文](#tool-context)** | 工具可以读取和产生的数据，包括状态、存储、运行时上下文的读写 | 持久 |
| **[生命周期上下文](#life-cycle-context)** | 模型和工具调用之间的处理，例如总结、护栏和日志 | 持久 |

> **临时上下文**
>
> LLM 在单次调用中可见的信息。可以修改消息、工具或提示词，而不更改已保存的状态。

> **持久上下文**
>
> 保存在状态中、可跨轮次使用的信息。生命周期钩子和工具写入会持久修改这些信息。

### 数据来源 {#data-sources}

在这个过程中，智能体会读取或写入多种数据：

| 数据来源 | 别称 | 作用范围 | 示例 |
| - | - | - | - |
| **运行时上下文** | 静态配置 | 当前对话 | 用户 ID、API 密钥、数据库连接、权限、环境设置 |
| **状态** | 短期记忆 | 当前对话 | 当前消息、上传的文件、认证状态、工具结果 |
| **存储** | 长期记忆 | 跨对话 | 用户偏好、提取出的要点、记忆和历史数据 |

### 工作原理 {#how-it-works}

LangChain 的[中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)是开发者落地上下文工程的基础机制。

可以用中间件挂接到智能体生命周期的任一步骤，从而：

* 更新上下文。
* 跳转到生命周期中的其他步骤。

本指南会多次用中间件 API 演示如何进行上下文工程。

## 模型上下文 {#model-context}

控制每次模型调用用到的指令、可用工具、模型和输出格式。这些决定直接影响可靠性和成本。

> [系统提示词](#system-prompt)
>
> 开发者提供给 LLM 的基础指令。

> [消息](#messages)
>
> 发送给 LLM 的完整消息列表，也就是对话历史。

> [工具](#tools)
>
> 智能体可调用以执行操作的工具。

> [模型](#model)
>
> 实际调用的模型及其配置。

> [响应格式](#response-format)
>
> 规定模型最终响应的模式。

这些模型上下文都可以从**状态**（短期记忆）、**存储**（长期记忆）或**运行时上下文**（静态配置）中获取。

### 系统提示词 {#system-prompt}

系统提示词设定 LLM 的行为和能力。不同用户、上下文及对话阶段可能需要不同指令。可靠的智能体会结合记忆、偏好和配置，向模型提供符合当前对话状态的指令。

#### 状态

从状态读取消息数量或对话上下文：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import dynamic_prompt, ModelRequest

@dynamic_prompt
def state_aware_prompt(request: ModelRequest) -> str:
    # request.messages is a shortcut for request.state["messages"]
    message_count = len(request.messages)

    base = "You are a helpful assistant."

    if message_count > 10:
        base += "\nThis is a long conversation - be extra concise."

    return base

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[state_aware_prompt]
)
```

#### 存储

从长期记忆读取用户偏好：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import dynamic_prompt, ModelRequest
from langgraph.store.memory import InMemoryStore

@dataclass
class Context:
    user_id: str

@dynamic_prompt
def store_aware_prompt(request: ModelRequest) -> str:
    user_id = request.runtime.context.user_id

    # Read from Store: get user preferences
    store = request.runtime.store
    user_prefs = store.get(("preferences",), user_id)

    base = "You are a helpful assistant."

    if user_prefs:
        style = user_prefs.value.get("communication_style", "balanced")
        base += f"\nUser prefers {style} responses."

    return base

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[store_aware_prompt],
    context_schema=Context,
    store=InMemoryStore()
)
```

#### 运行时上下文

从运行时上下文读取用户 ID 或配置：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import dynamic_prompt, ModelRequest

@dataclass
class Context:
    user_role: str
    deployment_env: str

@dynamic_prompt
def context_aware_prompt(request: ModelRequest) -> str:
    # Read from Runtime Context: user role and environment
    user_role = request.runtime.context.user_role
    env = request.runtime.context.deployment_env

    base = "You are a helpful assistant."

    if user_role == "admin":
        base += "\nYou have admin access. You can perform all operations."
    elif user_role == "viewer":
        base += "\nYou have read-only access. Guide users to read operations only."

    if env == "production":
        base += "\nBe extra careful with any data modifications."

    return base

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[context_aware_prompt],
    context_schema=Context
)
```

### 消息 {#messages}

消息组成发送给 LLM 的提示词。
需要妥善管理消息内容，让 LLM 得到生成合适回复所需的信息。

#### 状态

如果上传文件与当前查询相关，从状态中注入文件上下文：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from typing import Callable

@wrap_model_call
def inject_file_context(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Inject context about files user has uploaded this session."""
    # Read from State: get uploaded files metadata
    uploaded_files = request.state.get("uploaded_files", [])  # [!code highlight]

    if uploaded_files:
        # Build context about available files
        file_descriptions = []
        for file in uploaded_files:
            file_descriptions.append(
                f"- {file['name']} ({file['type']}): {file['summary']}"
            )

        file_context = f"""Files you have access to in this conversation:
{chr(10).join(file_descriptions)}

Reference these files when answering questions."""

        # Inject file context before recent messages
        messages = [  # [!code highlight]
            *request.messages,
            {"role": "user", "content": file_context},
        ]
        request = request.override(messages=messages)  # [!code highlight]

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[inject_file_context]
)
```

#### 存储

从存储注入用户的邮件写作风格，用于指导起草：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from typing import Callable
from langgraph.store.memory import InMemoryStore

@dataclass
class Context:
    user_id: str

@wrap_model_call
def inject_writing_style(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Inject user's email writing style from Store."""
    user_id = request.runtime.context.user_id  # [!code highlight]

    # Read from Store: get user's writing style examples
    store = request.runtime.store  # [!code highlight]
    writing_style = store.get(("writing_style",), user_id)  # [!code highlight]

    if writing_style:
        style = writing_style.value
        # Build style guide from stored examples
        style_context = f"""Your writing style:
- Tone: {style.get('tone', 'professional')}
- Typical greeting: "{style.get('greeting', 'Hi')}"
- Typical sign-off: "{style.get('sign_off', 'Best')}"
- Example email you've written:
{style.get('example_email', '')}"""

        # Append at end - models pay more attention to final messages
        messages = [
            *request.messages,
            {"role": "user", "content": style_context}
        ]
        request = request.override(messages=messages)  # [!code highlight]

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[inject_writing_style],
    context_schema=Context,
    store=InMemoryStore()
)
```

#### 运行时上下文

根据用户所在的司法辖区，从运行时上下文注入合规规则：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from typing import Callable

@dataclass
class Context:
    user_jurisdiction: str
    industry: str
    compliance_frameworks: list[str]

@wrap_model_call
def inject_compliance_rules(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Inject compliance constraints from Runtime Context."""
    # Read from Runtime Context: get compliance requirements
    jurisdiction = request.runtime.context.user_jurisdiction  # [!code highlight]
    industry = request.runtime.context.industry  # [!code highlight]
    frameworks = request.runtime.context.compliance_frameworks  # [!code highlight]

    # Build compliance constraints
    rules = []
    if "GDPR" in frameworks:
        rules.append("- Must obtain explicit consent before processing personal data")
        rules.append("- Users have right to data deletion")
    if "HIPAA" in frameworks:
        rules.append("- Cannot share patient health information without authorization")
        rules.append("- Must use secure, encrypted communication")
    if industry == "finance":
        rules.append("- Cannot provide financial advice without proper disclaimers")

    if rules:
        compliance_context = f"""Compliance requirements for {jurisdiction}:
{chr(10).join(rules)}"""

        # Append at end - models pay more attention to final messages
        messages = [
            *request.messages,
            {"role": "user", "content": compliance_context}
        ]
        request = request.override(messages=messages)  # [!code highlight]

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[inject_compliance_rules],
    context_schema=Context
)
```

> [!NOTE]
>
> **临时更新与持久更新消息：**
>
> 上述示例使用 `wrap_model_call` 进行**临时**更新，只改变本次调用发给模型的消息，不改变已保存的状态。
>
> 若要进行修改状态的**持久**更新，可以：
>
> * 从 `wrap_model_call` 返回带有 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 的 [`ExtendedModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ExtendedModelResponse)，从模型调用层注入状态更新。
> * 通过 `before_model`、`after_model` 或 `wrap_tool_call`（用于工具返回值）等生命周期钩子更新对话历史。详见[中间件文档](https://docs.langchain.com/oss/python/langchain/middleware.md)。
>
> 更多信息见[更新状态](https://docs.langchain.com/oss/python/langchain/middleware/custom.md#state-updates)。

### 工具 {#tools}

工具让模型能够与数据库、API 和外部系统交互。工具的定义和选择方式，直接影响模型能否有效完成任务。

#### 定义工具 {#defining-tools}

每个工具都要有清晰的名称、描述、参数名称和参数描述。这些信息除了描述工具，还指导模型判断何时及如何使用它。

```python
from langchain.tools import tool

@tool(parse_docstring=True)
def search_orders(
    user_id: str,
    status: str,
    limit: int = 10
) -> str:
    """Search for user orders by status.

    Use this when the user asks about order history or wants to check
    order status. Always filter by the provided status.

    Args:
        user_id: Unique identifier for the user
        status: Order status: 'pending', 'shipped', or 'delivered'
        limit: Maximum number of results to return
    """
    # Implementation here
    pass
```

#### 选择工具 {#selecting-tools}

并非所有情况下都适合使用同一套工具。工具过多会占用模型的上下文、增加错误；工具过少会限制能力。动态选择工具可以按认证状态、用户权限、功能开关或对话阶段调整可用工具集。

##### 状态

对话达到一定阶段后才启用高级工具：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from typing import Callable

@wrap_model_call
def state_based_tools(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Filter tools based on conversation State."""
    # Read from State: check if user has authenticated
    state = request.state  # [!code highlight]
    is_authenticated = state.get("authenticated", False)  # [!code highlight]
    message_count = len(state["messages"])

    # Only enable sensitive tools after authentication
    if not is_authenticated:
        tools = [t for t in request.tools if t.name.startswith("public_")]
        request = request.override(tools=tools)  # [!code highlight]
    elif message_count < 5:
        # Limit tools early in conversation
        tools = [t for t in request.tools if t.name != "advanced_search"]
        request = request.override(tools=tools)  # [!code highlight]

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[public_search, private_search, advanced_search],
    middleware=[state_based_tools]
)
```

##### 存储

按存储中的用户偏好或功能开关筛选工具：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from typing import Callable
from langgraph.store.memory import InMemoryStore

@dataclass
class Context:
    user_id: str

@wrap_model_call
def store_based_tools(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Filter tools based on Store preferences."""
    user_id = request.runtime.context.user_id

    # Read from Store: get user's enabled features
    store = request.runtime.store
    feature_flags = store.get(("features",), user_id)

    if feature_flags:
        enabled_features = feature_flags.value.get("enabled_tools", [])
        # Only include tools that are enabled for this user
        tools = [t for t in request.tools if t.name in enabled_features]
        request = request.override(tools=tools)

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, analysis_tool, export_tool],
    middleware=[store_based_tools],
    context_schema=Context,
    store=InMemoryStore()
)
```

##### 运行时上下文

按运行时上下文中的用户权限筛选工具：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from typing import Callable

@dataclass
class Context:
    user_role: str

@wrap_model_call
def context_based_tools(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Filter tools based on Runtime Context permissions."""
    # Read from Runtime Context: get user role
    user_role = request.runtime.context.user_role

    if user_role == "admin":
        # Admins get all tools
        pass
    elif user_role == "editor":
        # Editors can't delete
        tools = [t for t in request.tools if t.name != "delete_data"]
        request = request.override(tools=tools)
    else:
        # Viewers get read-only tools
        tools = [t for t in request.tools if t.name.startswith("read_")]
        request = request.override(tools=tools)

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[read_data, write_data, delete_data],
    middleware=[context_based_tools],
    context_schema=Context
)
```

有关如何筛选预先注册的工具，以及如何在运行时注册工具（例如从 MCP 服务器获取），参阅[动态工具](https://docs.langchain.com/oss/python/langchain/tools.md#dynamic-tool-selection)。

### 模型 {#model}

不同模型的优势、成本和上下文窗口不同。应根据眼下的任务选择合适模型；在同一次智能体运行中，也可以切换模型。

#### 状态

根据状态中的对话长度切换模型：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from langchain.chat_models import init_chat_model
from typing import Callable

# Initialize models once outside the middleware
large_model = init_chat_model("claude-sonnet-4-6")
standard_model = init_chat_model("gpt-6.1-sol")
efficient_model = init_chat_model("gpt-5.4-mini")

@wrap_model_call
def state_based_model(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Select model based on State conversation length."""
    # request.messages is a shortcut for request.state["messages"]
    message_count = len(request.messages)  # [!code highlight]

    if message_count > 20:
        # Long conversation - use model with larger context window
        model = large_model
    elif message_count > 10:
        # Medium conversation
        model = standard_model
    else:
        # Short conversation - use efficient model
        model = efficient_model

    request = request.override(model=model)  # [!code highlight]

    return handler(request)

agent = create_agent(
    model="gpt-5.4-mini",
    tools=[...],
    middleware=[state_based_model]
)
```

#### 存储

从存储读取用户首选模型：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from langchain.chat_models import init_chat_model
from typing import Callable
from langgraph.store.memory import InMemoryStore

@dataclass
class Context:
    user_id: str

# Initialize available models once
MODEL_MAP = {
    "gpt-6.1-sol": init_chat_model("gpt-6.1-sol"),
    "gpt-5.4-mini": init_chat_model("gpt-5.4-mini"),
    "claude-sonnet": init_chat_model("claude-sonnet-4-6"),
}

@wrap_model_call
def store_based_model(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Select model based on Store preferences."""
    user_id = request.runtime.context.user_id

    # Read from Store: get user's preferred model
    store = request.runtime.store
    user_prefs = store.get(("preferences",), user_id)

    if user_prefs:
        preferred_model = user_prefs.value.get("preferred_model")
        if preferred_model and preferred_model in MODEL_MAP:
            request = request.override(model=MODEL_MAP[preferred_model])

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[store_based_model],
    context_schema=Context,
    store=InMemoryStore()
)
```

#### 运行时上下文

根据运行时上下文中的成本上限或环境选择模型：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from langchain.chat_models import init_chat_model
from typing import Callable

@dataclass
class Context:
    cost_tier: str
    environment: str

# Initialize models once outside the middleware
premium_model = init_chat_model("claude-sonnet-4-6")
standard_model = init_chat_model("gpt-6.1-sol")
budget_model = init_chat_model("gpt-5.4-mini")

@wrap_model_call
def context_based_model(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Select model based on Runtime Context."""
    # Read from Runtime Context: cost tier and environment
    cost_tier = request.runtime.context.cost_tier
    environment = request.runtime.context.environment

    if environment == "production" and cost_tier == "premium":
        # Production premium users get best model
        model = premium_model
    elif cost_tier == "budget":
        # Budget tier gets efficient model
        model = budget_model
    else:
        # Standard tier
        model = standard_model

    request = request.override(model=model)

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[context_based_model],
    context_schema=Context
)
```

更多示例见[动态选择模型](https://docs.langchain.com/oss/python/langchain/models.md#dynamic-model-selection)。

### 响应格式 {#response-format}

结构化输出把非结构化文本转换成经过验证的结构化数据。需要提取具体字段或为下游系统返回数据时，自由文本通常不够用。

**工作原理：**如果为响应格式提供一个模式，就可约束模型最终响应的结构。智能体不断重复模型调用与工具调用，直到模型无需再调用工具，随后将最终响应转换为所提供的格式。

#### 定义格式 {#defining-formats}

模式定义用于指导模型。字段名、类型和描述共同说明输出需要严格遵循的格式。

```python
from pydantic import BaseModel, Field

class CustomerSupportTicket(BaseModel):
    """Structured ticket information extracted from customer message."""

    category: str = Field(
        description="Issue category: 'billing', 'technical', 'account', or 'product'"
    )
    priority: str = Field(
        description="Urgency level: 'low', 'medium', 'high', or 'critical'"
    )
    summary: str = Field(
        description="One-sentence summary of the customer's issue"
    )
    customer_sentiment: str = Field(
        description="Customer's emotional tone: 'frustrated', 'neutral', or 'satisfied'"
    )
```

#### 选择格式 {#selecting-formats}

动态选择响应格式可按用户偏好、对话阶段或角色切换模式：早期返回简单格式，任务变复杂时再返回更详细的格式。

##### 状态

按对话状态配置结构化输出：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from pydantic import BaseModel, Field
from typing import Callable

class SimpleResponse(BaseModel):
    """Simple response for early conversation."""
    answer: str = Field(description="A brief answer")

class DetailedResponse(BaseModel):
    """Detailed response for established conversation."""
    answer: str = Field(description="A detailed answer")
    reasoning: str = Field(description="Explanation of reasoning")
    confidence: float = Field(description="Confidence score 0-1")

@wrap_model_call
def state_based_output(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Select output format based on State."""
    # request.messages is a shortcut for request.state["messages"]
    message_count = len(request.messages)  # [!code highlight]

    if message_count < 3:
        # Early conversation - use simple format
        request = request.override(response_format=SimpleResponse)  # [!code highlight]
    else:
        # Established conversation - use detailed format
        request = request.override(response_format=DetailedResponse)  # [!code highlight]

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[state_based_output]
)
```

##### 存储

根据存储中的用户偏好配置输出格式：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from pydantic import BaseModel, Field
from typing import Callable
from langgraph.store.memory import InMemoryStore

@dataclass
class Context:
    user_id: str

class VerboseResponse(BaseModel):
    """Verbose response with details."""
    answer: str = Field(description="Detailed answer")
    sources: list[str] = Field(description="Sources used")

class ConciseResponse(BaseModel):
    """Concise response."""
    answer: str = Field(description="Brief answer")

@wrap_model_call
def store_based_output(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Select output format based on Store preferences."""
    user_id = request.runtime.context.user_id

    # Read from Store: get user's preferred response style
    store = request.runtime.store
    user_prefs = store.get(("preferences",), user_id)

    if user_prefs:
        style = user_prefs.value.get("response_style", "concise")
        if style == "verbose":
            request = request.override(response_format=VerboseResponse)
        else:
            request = request.override(response_format=ConciseResponse)

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[store_based_output],
    context_schema=Context,
    store=InMemoryStore()
)
```

##### 运行时上下文

根据运行时上下文中的用户角色或环境等条件配置输出格式：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from pydantic import BaseModel, Field
from typing import Callable

@dataclass
class Context:
    user_role: str
    environment: str

class AdminResponse(BaseModel):
    """Response with technical details for admins."""
    answer: str = Field(description="Answer")
    debug_info: dict = Field(description="Debug information")
    system_status: str = Field(description="System status")

class UserResponse(BaseModel):
    """Simple response for regular users."""
    answer: str = Field(description="Answer")

@wrap_model_call
def context_based_output(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Select output format based on Runtime Context."""
    # Read from Runtime Context: user role and environment
    user_role = request.runtime.context.user_role
    environment = request.runtime.context.environment

    if user_role == "admin" and environment == "production":
        # Admins in production get detailed output
        request = request.override(response_format=AdminResponse)
    else:
        # Regular users get simple output
        request = request.override(response_format=UserResponse)

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[context_based_output],
    context_schema=Context
)
```

## 工具上下文 {#tool-context}

工具的特点是既能读取上下文，也能写入上下文。

最基本的情况下，工具收到 LLM 提供的请求参数，完成处理，再以工具消息返回结果。

工具还可以为模型获取完成任务所需的重要信息。

### 读取 {#reads}

大多数实际工具仅靠 LLM 提供的参数不够用。例如，查询数据库需要用户 ID，调用外部服务需要 API 密钥，作出判断需要当前会话状态。工具可从状态、存储和运行时上下文中获取这些信息。

#### 状态

读取状态以查看当前会话信息：

```python
from langchain.tools import tool, ToolRuntime
from langchain.agents import create_agent

@tool
def check_authentication(
    runtime: ToolRuntime
) -> str:
    """Check if user is authenticated."""
    # Read from State: check current auth status
    current_state = runtime.state
    is_authenticated = current_state.get("authenticated", False)

    if is_authenticated:
        return "User is authenticated"
    else:
        return "User is not authenticated"

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[check_authentication]
)
```

#### 存储

从存储读取持久保存的用户偏好：

```python
from dataclasses import dataclass
from langchain.tools import tool, ToolRuntime
from langchain.agents import create_agent
from langgraph.store.memory import InMemoryStore

@dataclass
class Context:
    user_id: str

@tool
def get_preference(
    preference_key: str,
    runtime: ToolRuntime[Context]
) -> str:
    """Get user preference from Store."""
    user_id = runtime.context.user_id

    # Read from Store: get existing preferences
    store = runtime.store
    existing_prefs = store.get(("preferences",), user_id)

    if existing_prefs:
        value = existing_prefs.value.get(preference_key)
        return f"{preference_key}: {value}" if value else f"No preference set for {preference_key}"
    else:
        return "No preferences found"

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[get_preference],
    context_schema=Context,
    store=InMemoryStore()
)
```

#### 运行时上下文

从运行时上下文读取 API 密钥、用户 ID 等配置：

```python
from dataclasses import dataclass
from langchain.tools import tool, ToolRuntime
from langchain.agents import create_agent

@dataclass
class Context:
    user_id: str
    api_key: str
    db_connection: str

@tool
def fetch_user_data(
    query: str,
    runtime: ToolRuntime[Context]
) -> str:
    """Fetch data using Runtime Context configuration."""
    # Read from Runtime Context: get API key and DB connection
    user_id = runtime.context.user_id
    api_key = runtime.context.api_key
    db_connection = runtime.context.db_connection

    # Use configuration to fetch data
    results = perform_database_query(db_connection, query, api_key)

    return f"Found {len(results)} results for user {user_id}"

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[fetch_user_data],
    context_schema=Context
)

# Invoke with runtime context
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Get my data"}]},
    context=Context(
        user_id="user_123",
        api_key="sk-...",
        db_connection="postgresql://..."
    )
)
```

### 写入 {#writes}

工具结果可以帮助智能体完成当前任务。工具既可把结果直接返回给模型，也可更新智能体的记忆，让后续步骤获取重要上下文。

#### 状态

使用 `Command` 写入状态，记录当前会话的信息：

```python
from langchain.tools import tool, ToolRuntime
from langchain.agents import create_agent
from langgraph.types import Command

@tool
def authenticate_user(
    password: str,
    runtime: ToolRuntime
) -> Command:
    """Authenticate user and update State."""
    # Perform authentication (simplified)
    if password == "correct":
        # Write to State: mark as authenticated using Command
        return Command(
            update={"authenticated": True},
        )
    else:
        return Command(update={"authenticated": False})

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[authenticate_user]
)
```

#### 存储

写入存储，使数据跨会话保留：

```python
from dataclasses import dataclass
from langchain.tools import tool, ToolRuntime
from langchain.agents import create_agent
from langgraph.store.memory import InMemoryStore

@dataclass
class Context:
    user_id: str

@tool
def save_preference(
    preference_key: str,
    preference_value: str,
    runtime: ToolRuntime[Context]
) -> str:
    """Save user preference to Store."""
    user_id = runtime.context.user_id

    # Read existing preferences
    store = runtime.store
    existing_prefs = store.get(("preferences",), user_id)

    # Merge with new preference
    prefs = existing_prefs.value if existing_prefs else {}
    prefs[preference_key] = preference_value

    # Write to Store: save updated preferences
    store.put(("preferences",), user_id, prefs)

    return f"Saved preference: {preference_key} = {preference_value}"

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[save_preference],
    context_schema=Context,
    store=InMemoryStore()
)
```

有关工具中访问状态、存储和运行时上下文的完整示例，见[工具](https://docs.langchain.com/oss/python/langchain/tools.md)。

## 生命周期上下文 {#life-cycle-context}

控制智能体核心步骤**之间**发生的事，也就是拦截数据流来实现总结、护栏和日志等贯穿各步骤的功能。

如[模型上下文](#model-context)和[工具上下文](#tool-context)两节所示，[中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)是实际开展上下文工程的机制。可以将中间件挂接到智能体生命周期的任一步骤，并执行以下操作：

1. **更新上下文**：修改状态和存储以保留变更，更新对话历史，或保存有用的发现。
2. **在生命周期中跳转**：根据上下文转到循环中的其他步骤，例如满足条件时跳过工具执行，或修改上下文后重新调用模型。

![智能体循环中的中间件钩子](/assets/diagrams/middleware-flow.zh.svg)

### 示例：总结 {#example-summarization}

常见的生命周期做法之一，是在对话历史过长时自动压缩它。与[模型上下文](#messages)一节中的临时消息裁剪不同，总结会**持久更新状态**：较早的消息会被替换成摘要，供后续各轮使用。

LangChain 为此提供了内置中间件：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import SummarizationMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[
        SummarizationMiddleware(
            model="gpt-5.4-mini",
            trigger={"tokens": 4000},
            keep=("messages", 20),
        ),
    ],
)
```

当对话超出 token 上限时，`SummarizationMiddleware` 会自动：

1. 单独调用一次 LLM 来总结较早的消息。
2. 在状态中持久地用一条摘要消息替换它们。
3. 原样保留较新的消息，以维持上下文。

总结后的对话历史会持久保存。后续轮次看到的是摘要，而非原始消息。

> [!NOTE]
>
> 内置中间件、可用钩子和自定义中间件的完整说明，见[中间件文档](https://docs.langchain.com/oss/python/langchain/middleware.md)。

## 最佳实践 {#best-practices}

1. **从简单做起**：先用静态提示词和工具，仅在有需要时增加动态逻辑。
2. **逐项测试**：每次只添加一项上下文工程功能。
3. **监控性能**：跟踪模型调用次数、token 用量和延迟。
4. **使用内置中间件**：例如 [`SummarizationMiddleware`](https://docs.langchain.com/oss/python/langchain/middleware#summarization) 和 [`LLMToolSelectorMiddleware`](https://docs.langchain.com/oss/python/langchain/middleware#llm-tool-selector)。
5. **记录上下文策略**：说明传入了哪些上下文，以及为什么。
6. **区分临时和持久变更**：模型上下文的变更仅在单次调用中生效，生命周期上下文的变更会保存到状态。

## 相关资源 {#related-resources}

* [上下文概念概述](https://docs.langchain.com/oss/python/concepts/context.md)：了解上下文类型及适用场景。
* [中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)：完整的中间件指南。
* [工具](https://docs.langchain.com/oss/python/langchain/tools.md)：创建工具和访问上下文。
* [记忆](https://docs.langchain.com/oss/python/concepts/memory.md)：短期和长期记忆的常见模式。
* [智能体](https://docs.langchain.com/oss/python/langchain/agents.md)：智能体核心概念。

***

通过 MCP [将本文档连接到所用的智能体](https://docs.langchain.com/use-these-docs.md)，获取即时解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/context-engineering.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
