---
title: Custom middleware
titleZh: 自定义中间件
source: https://docs.langchain.com/oss/python/langchain/middleware/custom
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt) 中查看完整的上游文档目录。

# Custom middleware（自定义中间件）

要构建自定义中间件，可以实现钩子，让它们在智能体执行流程的指定位置运行。

## Hooks（钩子） {#hooks}

中间件提供两种钩子，用来拦截智能体的执行过程：

- [Node-style hooks（节点式钩子）](#node-style-hooks)：在指定执行点按顺序运行。
- [Wrap-style hooks（包装式钩子）](#wrap-style-hooks)：在每次模型调用或工具调用的前后运行。

### Node-style hooks（节点式钩子） {#node-style-hooks}

这种钩子在指定执行点按顺序运行，适用于记录日志、校验和更新状态。

可以根据中间件的需要，在节点式和包装式钩子之间选择。

**节点式钩子**在指定的执行点运行：

| 钩子 | 运行时机 |
| - | - |
| `before_agent` | 智能体启动前，每次调用一次 |
| `before_model` | 每次调用模型前 |
| `after_model` | 每次模型响应后 |
| `after_agent` | 智能体运行完成后，每次调用一次 |

**包装式钩子**包裹每次调用，让你控制调用是如何执行的：

| 钩子 | 运行时机 |
| - | - |
| `wrap_model_call` | 包裹每次模型调用 |
| `wrap_tool_call` | 包裹每次工具调用 |

**示例：**

> **Decorator（装饰器）**
>
> ```python
> from langchain.agents.middleware import before_model, after_model, AgentState
> from langchain.messages import AIMessage
> from langgraph.runtime import Runtime
> from typing import Any
>
>
> @before_model(can_jump_to=["end"])
> def check_message_limit(state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
>     if len(state["messages"]) >= 50:
>         return {
>             "messages": [AIMessage("Conversation limit reached.")],
>             "jump_to": "end"
>         }
>     return None
>
> @after_model
> def log_response(state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
>     print(f"Model returned: {state['messages'][-1].content}")
>     return None
> ```

> **Class（类）**
>
> ```python
> from langchain.agents.middleware import AgentMiddleware, AgentState, hook_config
> from langchain.messages import AIMessage
> from langgraph.runtime import Runtime
> from typing import Any
>
> class MessageLimitMiddleware(AgentMiddleware):
>     def __init__(self, max_messages: int = 50):
>         super().__init__()
>         self.max_messages = max_messages
>
>     @hook_config(can_jump_to=["end"])
>     def before_model(self, state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
>         if len(state["messages"]) >= self.max_messages:
>             return {
>                 "messages": [AIMessage("Conversation limit reached.")],
>                 "jump_to": "end"
>             }
>         return None
>
>     def after_model(self, state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
>         print(f"Model returned: {state['messages'][-1].content}")
>         return None
> ```

### Wrap-style hooks（包装式钩子） {#wrap-style-hooks}

这种钩子会拦截执行，让你控制被包装的处理函数何时调用，适用于重试、缓存和转换。

可以不调用处理函数（短路）、调用一次（正常流程），也可以调用多次（重试）：

**可用的钩子：**

- `wrap_model_call`：包裹每次模型调用。
- `wrap_tool_call`：包裹每次工具调用。

**示例：**

> **Decorator（装饰器）**
>
> ```python
> from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
> from typing import Callable
>
>
> @wrap_model_call
> def retry_model(
>     request: ModelRequest,
>     handler: Callable[[ModelRequest], ModelResponse],
> ) -> ModelResponse:
>     for attempt in range(3):
>         try:
>             return handler(request)
>         except Exception as e:
>             if attempt == 2:
>                 raise
>             print(f"Retry {attempt + 1}/3 after error: {e}")
> ```

> **Class（类）**
>
> ```python
> from langchain.agents.middleware import AgentMiddleware, ModelRequest, ModelResponse
> from typing import Callable
>
> class RetryMiddleware(AgentMiddleware):
>     def __init__(self, max_retries: int = 3):
>         super().__init__()
>         self.max_retries = max_retries
>
>     def wrap_model_call(
>         self,
>         request: ModelRequest,
>         handler: Callable[[ModelRequest], ModelResponse],
>     ) -> ModelResponse:
>         for attempt in range(self.max_retries):
>             try:
>                 return handler(request)
>             except Exception as e:
>                 if attempt == self.max_retries - 1:
>                     raise
>                 print(f"Retry {attempt + 1}/{self.max_retries} after error: {e}")
> ```

## State updates（状态更新） {#state-updates}

节点式和包装式钩子都可以更新智能体状态，但机制不同：

- **节点式钩子**（`before_agent`、`before_model`、`after_model`、`after_agent`）：直接返回字典。图的归约器（Reducer）会将字典应用到智能体状态。
- **包装式钩子**（`wrap_model_call`、`wrap_tool_call`）：对于模型调用，返回一个 [`ExtendedModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ExtendedModelResponse)，并在其中附上 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)，将状态更新和模型响应一并送出；对于工具调用，直接返回 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)。需要根据调用过程中的逻辑跟踪或更新状态时可以这样做，例如记录触发摘要的时机、用量元数据，或根据请求和响应计算自定义字段。

### Node-style hooks（节点式钩子） {#node-style-hooks-1}

节点式钩子返回一个字典，框架据此把更新合并到智能体状态。字典的键对应状态字段。

```python
from langchain.agents.middleware import after_model, AgentState
from langgraph.runtime import Runtime
from typing import Any
from typing_extensions import NotRequired


class TrackingState(AgentState):
    model_call_count: NotRequired[int]


@after_model(state_schema=TrackingState)
def increment_after_model(state: TrackingState, runtime: Runtime) -> dict[str, Any] | None:
    return {"model_call_count": state.get("model_call_count", 0) + 1}
```

### Wrap-style hooks（包装式钩子） {#wrap-style-hooks-1}

要从模型调用层注入状态更新，可让 `wrap_model_call` 返回一个 [`ExtendedModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ExtendedModelResponse)，其中包含一个 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)：

```python
from typing import Callable
from langchain.agents.middleware import (
    wrap_model_call,
    ModelRequest,
    ModelResponse,
    AgentState,
    ExtendedModelResponse
)
from langgraph.types import Command
from typing_extensions import NotRequired

class UsageTrackingState(AgentState):
    """Agent state with token usage tracking."""

    last_model_call_tokens: NotRequired[int]


@wrap_model_call(state_schema=UsageTrackingState)
def track_usage(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse],
) -> ExtendedModelResponse:
    response = handler(request)
    return ExtendedModelResponse(
        model_response=response,
        command=Command(update={"last_model_call_tokens": 150}),
    )
```

[`Command`](https://reference.langchain.com/python/langgraph/types/Command) 会经由图的归约器处理，确保更新正确应用，新消息会追加到已有状态，而不是替换它。

#### Composition with multiple middleware（组合多个中间件） {#composition-with-multiple-middleware}

如果多个中间件层都返回 `ExtendedModelResponse`，各自的命令会组合起来：

- **通过归约器应用命令**：每个 `Command` 都会成为一次独立的状态更新。对于消息，这意味着新的消息会追加到已有列表。
- **冲突时外层优先**：没有归约器的状态字段会先应用内层命令，再应用外层命令。若同一个键有冲突，最外层中间件的值优先。
- **支持安全重试**：如果外层中间件的逻辑可能多次调用 `handler()`（例如重试），较早调用生成的命令会被丢弃。

```python
from typing import Annotated, Callable

from langchain.agents.middleware import (
    AgentMiddleware,
    AgentState,
    ExtendedModelResponse,
    ModelRequest,
    ModelResponse,
)
from langchain.messages import SystemMessage
from langgraph.types import Command
from typing_extensions import NotRequired


def _last_wins(_a: str, b: str) -> str:
    """Reducer: last writer wins (outer overwrites inner)."""
    return b


class CustomMiddlewareState(AgentState):
    """Agent state: trace_layer uses last-wins (outer wins), messages use additive reducer."""

    # Non-reducer field with last-wins: both middleware write; outermost value wins
    trace_layer: NotRequired[Annotated[str, _last_wins]]


class OuterMiddleware(AgentMiddleware):
    def wrap_model_call(
        self,
        request: ModelRequest,
        handler: Callable[[ModelRequest], ModelResponse],
    ) -> ExtendedModelResponse:
        response = handler(request)
        return ExtendedModelResponse(
            model_response=response,
            command=Command(update={
                "trace_layer": "outer",
                "messages": [SystemMessage(content="[Outer ran]")],
            }),
        )


class InnerMiddleware(AgentMiddleware):
    """Adds trace_layer and message. Outer adds to same keys; trace_layer: outer wins, messages: additive."""

    def wrap_model_call(
        self,
        request: ModelRequest,
        handler: Callable[[ModelRequest], ModelResponse],
    ):
        response = handler(request)
        return ExtendedModelResponse(
            model_response=response,
            command=Command(update={
                "trace_layer": "inner",
                "messages": [SystemMessage(content="[Inner ran]")],
            }),
        )
```

## Create middleware（创建中间件） {#create-middleware}

有两种创建中间件的方式：

- [Decorator-based middleware（基于装饰器的中间件）](#decorator-based-middleware)：只需要一个钩子时，可用装饰器简单快捷地包装单个函数。
- [Class-based middleware（基于类的中间件）](#class-based-middleware)：适合需要多个钩子或有复杂配置的中间件。

### Decorator-based middleware（基于装饰器的中间件） {#decorator-based-middleware}

只需要一个钩子时，可用装饰器简单快捷地包装单个函数。

**可用的装饰器：**

**节点式：**

- [`@before_agent`](https://reference.langchain.com/python/langchain/agents/middleware/types/before_agent)：智能体启动前运行，每次调用一次。
- [`@before_model`](https://reference.langchain.com/python/langchain/agents/middleware/types/before_model)：每次调用模型前运行。
- [`@after_model`](https://reference.langchain.com/python/langchain/agents/middleware/types/after_model)：每次模型响应后运行。
- [`@after_agent`](https://reference.langchain.com/python/langchain/agents/middleware/types/after_agent)：智能体运行完成后运行，每次调用一次。

**包装式：**

- [`@wrap_model_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_model_call)：用自定义逻辑包裹每次模型调用。
- [`@wrap_tool_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_tool_call)：用自定义逻辑包裹每次工具调用。

**辅助装饰器：**

- [`@dynamic_prompt`](https://reference.langchain.com/python/langchain/agents/middleware/types/dynamic_prompt)：生成动态系统提示词。

**示例：**

```python
from langchain.agents.middleware import (
    before_model,
    wrap_model_call,
    AgentState,
    ModelRequest,
    ModelResponse,
)
from langchain.agents import create_agent
from langgraph.runtime import Runtime
from typing import Any, Callable


@before_model
def log_before_model(state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
    print(f"About to call model with {len(state['messages'])} messages")
    return None

@wrap_model_call
def retry_model(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse],
) -> ModelResponse:
    for attempt in range(3):
        try:
            return handler(request)
        except Exception as e:
            if attempt == 2:
                raise
            print(f"Retry {attempt + 1}/3 after error: {e}")

agent = create_agent(
    model="gpt-6.1-sol",
    middleware=[log_before_model, retry_model],
    tools=[...],
)
```

**适合使用装饰器的情况：**

- 只需一个钩子。
- 无需复杂配置。
- 希望快速搭建原型。

### Class-based middleware（基于类的中间件） {#class-based-middleware}

有多个钩子或配置较复杂时，使用类会更灵活。如果同一个钩子需要同步和异步两种实现，或需要在一个中间件内组合多个钩子，也可以使用类。

`AgentMiddleware` 子类可声明三个类属性，智能体工厂会在编译时读取它们：

- `state_schema`：通过自定义字段扩展智能体状态。参阅 [Custom state schema（自定义状态模式）](#custom-state-schema)。
- `tools`：注册中间件附带的额外工具，例如待办列表中间件的 `write_todos`。
- `transformers`：注册能够区分作用域的流转换器工厂。参阅 [Custom stream transformers（自定义流转换器）](#custom-stream-transformers)。

**示例：**

```python
from langchain.agents.middleware import (
    AgentMiddleware,
    AgentState,
    ModelRequest,
    ModelResponse,
)
from langgraph.runtime import Runtime
from typing import Any, Callable

class LoggingMiddleware(AgentMiddleware):
    def before_model(self, state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
        print(f"About to call model with {len(state['messages'])} messages")
        return None

    def after_model(self, state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
        print(f"Model returned: {state['messages'][-1].content}")
        return None

    async def abefore_model(
        self, state: AgentState, runtime: Runtime
    ) -> dict[str, Any] | None:
        # Async version of before_model
        return None

    async def aafter_model(
        self, state: AgentState, runtime: Runtime
    ) -> dict[str, Any] | None:
        # Async version of after_model
        print(f"Model returned: {state['messages'][-1].content}")
        return None


agent = create_agent(
    model="gpt-6.1-sol",
    middleware=[LoggingMiddleware()],
    tools=[...],
)
```

**适合使用类的情况：**

- 同一个钩子需要同步和异步两种实现。
- 一个中间件需要多个钩子。
- 需要复杂配置，例如可调阈值或自定义模型。
- 需要在不同项目中复用，并在实例化时传入配置。

## Custom state schema（自定义状态模式） {#custom-state-schema}

如果中间件需要在多个钩子之间追踪状态，可以用自定义属性扩展智能体的状态。这可以用来：

- **在整个执行过程中追踪状态**：维护计数器、标志位或其他贯穿智能体整个执行过程的值。

- **在钩子之间共享数据**：把信息从 `before_model` 传到 `after_model`，或在不同的中间件实例之间传递信息。

- **处理多个组件共用的功能**：不修改智能体的核心逻辑，即可添加速率限制、用量追踪、用户上下文或审计日志等功能。

- **根据条件作出决策**：根据累积的状态判断是继续执行、跳到其他节点，还是动态调整行为。

> **Decorator（装饰器）**
>
> ```python
> from langchain.agents import create_agent
> from langchain.messages import HumanMessage
> from langchain.agents.middleware import AgentState, before_model, after_model
> from typing_extensions import NotRequired
> from typing import Any
> from langgraph.runtime import Runtime
>
>
> class CustomState(AgentState):
>     model_call_count: NotRequired[int]
>     user_id: NotRequired[str]
>
>
> @before_model(state_schema=CustomState, can_jump_to=["end"])
> def check_call_limit(state: CustomState, runtime: Runtime) -> dict[str, Any] | None:
>     count = state.get("model_call_count", 0)
>     if count > 10:
>         return {"jump_to": "end"}
>     return None
>
>
> @after_model(state_schema=CustomState)
> def increment_counter(state: CustomState, runtime: Runtime) -> dict[str, Any] | None:
>     return {"model_call_count": state.get("model_call_count", 0) + 1}
>
>
> agent = create_agent(
>     model="gpt-6.1-sol",
>     middleware=[check_call_limit, increment_counter],
>     tools=[],
> )
>
> # Invoke with custom state
> result = agent.invoke({
>     "messages": [HumanMessage("Hello")],
>     "model_call_count": 0,
>     "user_id": "user-123",
> })
> ```

> **Class（类）**
>
> ```python
> from langchain.agents import create_agent
> from langchain.messages import HumanMessage
> from langchain.agents.middleware import AgentState, AgentMiddleware
> from typing_extensions import NotRequired
> from typing import Any
>
>
> class CustomState(AgentState):
>     model_call_count: NotRequired[int]
>     user_id: NotRequired[str]
>
>
> class CallCounterMiddleware(AgentMiddleware[CustomState]):
>     state_schema = CustomState
>
>     def before_model(self, state: CustomState, runtime) -> dict[str, Any] | None:
>         count = state.get("model_call_count", 0)
>         if count > 10:
>             return {"jump_to": "end"}
>         return None
>
>     def after_model(self, state: CustomState, runtime) -> dict[str, Any] | None:
>         return {"model_call_count": state.get("model_call_count", 0) + 1}
>
>
> agent = create_agent(
>     model="gpt-6.1-sol",
>     middleware=[CallCounterMiddleware()],
>     tools=[],
> )
>
> # Invoke with custom state
> result = agent.invoke({
>     "messages": [HumanMessage("Hello")],
>     "model_call_count": 0,
>     "user_id": "user-123",
> })
> ```

## Custom stream transformers（自定义流转换器） {#custom-stream-transformers}

> **说明**
>
> 在中间件中注册转换器需要 `langchain>=1.3.2`。

中间件可注册流转换器工厂，把智能体实时流中的事件投影到带类型的扩展通道。这样可输出计数器、旁路产物或部分结果，也可在传输时遮盖敏感内容，而不必依赖框架内置的投影。

编译时，中间件注册的工厂会与调用方直接传给智能体工厂的项目合并。[最终排序规则](https://docs.langchain.com/oss/python/langchain/event-streaming#register-transformers-on-middleware)把内置的 `ToolCallTransformer` 保留在最前面，并把调用方提供的项目放在最后。

将 `transformers` 类属性设为由工厂可调用对象组成的元组。每个工厂的类型都是 `Callable[[tuple[str, ...]], StreamTransformer]`，调用形式为 `factory(scope)`。`scope` 是 mini-mux 的作用域元组：根图为 `()`，子图为非空元组。每次调用都返回新的转换器，可确保各子图彼此隔离。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import AgentMiddleware


class ToolActivityMiddleware(AgentMiddleware):
    transformers = (ToolActivityTransformer,)


agent = create_agent(
    model="gpt-5-nano",
    tools=[...],
    middleware=[ToolActivityMiddleware()],
)
```

完整的排序规则和个人可识别信息（PII）遮盖示例见 [Register transformers on middleware（在中间件上注册转换器）](https://docs.langchain.com/oss/python/langchain/event-streaming#register-transformers-on-middleware)。

## Execution order（执行顺序） {#execution-order}

使用多个中间件时，要留意它们的执行顺序：

```python
agent = create_agent(
    model="gpt-6.1-sol",
    middleware=[middleware1, middleware2, middleware3],
    tools=[...],
)
```

> **执行流程**
>
> **前置钩子按顺序运行：**
>
> 1. `middleware1.before_agent()`
> 2. `middleware2.before_agent()`
> 3. `middleware3.before_agent()`
>
> **智能体循环开始**
>
> 4. `middleware1.before_model()`
> 5. `middleware2.before_model()`
> 6. `middleware3.before_model()`
>
> **包装式钩子像函数调用一样嵌套：**
>
> 7. `middleware1.wrap_model_call()` → `middleware2.wrap_model_call()` → `middleware3.wrap_model_call()` → 模型
>
> **后置钩子按相反顺序运行：**
>
> 8. `middleware3.after_model()`
> 9. `middleware2.after_model()`
> 10. `middleware1.after_model()`
>
> **智能体循环结束**
>
> 11. `middleware3.after_agent()`
> 12. `middleware2.after_agent()`
> 13. `middleware1.after_agent()`

**关键规则：**

- `before_*` 钩子：从第一个中间件到最后一个。
- `after_*` 钩子：从最后一个中间件到第一个。
- `wrap_*` 钩子：逐层嵌套，第一个中间件包裹其余中间件。

## Agent jumps（智能体流程跳转） {#agent-jumps}

要让中间件提前退出，可返回一个包含 `jump_to` 的字典：

**可用的跳转目标：**

- `'end'`：跳到智能体执行流程末尾，或跳到第一个 `after_agent` 钩子。
- `'tools'`：跳到工具节点。
- `'model'`：跳到模型节点，或跳到第一个 `before_model` 钩子。

> **Decorator（装饰器）**
>
> ```python
> from langchain.agents.middleware import after_model, hook_config, AgentState
> from langchain.messages import AIMessage
> from langgraph.runtime import Runtime
> from typing import Any
>
>
> @after_model
> @hook_config(can_jump_to=["end"])
> def check_for_blocked(state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
>     last_message = state["messages"][-1]
>     if "BLOCKED" in last_message.content:
>         return {
>             "messages": [AIMessage("I cannot respond to that request.")],
>             "jump_to": "end"
>         }
>     return None
> ```

> **Class（类）**
>
> ```python
> from langchain.agents.middleware import AgentMiddleware, hook_config, AgentState
> from langchain.messages import AIMessage
> from langgraph.runtime import Runtime
> from typing import Any
>
> class BlockedContentMiddleware(AgentMiddleware):
>     @hook_config(can_jump_to=["end"])
>     def after_model(self, state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
>         last_message = state["messages"][-1]
>         if "BLOCKED" in last_message.content:
>             return {
>                 "messages": [AIMessage("I cannot respond to that request.")],
>                 "jump_to": "end"
>             }
>         return None
> ```

## Configure tracing（配置追踪） {#configure-tracing}

> **说明**
>
> 需要 `langchain>=1.3.15`。

默认情况下，中间件钩子的追踪跨度（Span）会记录钩子的输入和输出。通过 `trace_policy` 可以配置记录内容。`TracePolicy` 接受 `process_inputs`、`process_outputs` 等可调用对象，用来转换追踪记录里的值；`omit_payload` 则会完全省略相应的数据。如果完整的消息历史对理解中间件的作用没什么帮助，可用这个设置减少不必要的记录。

要在某个中间件的追踪中省略输入数据：

```python
from langchain.agents.middleware import AgentMiddleware, TracePolicy, omit_payload

class MyMiddleware(AgentMiddleware):
    trace_policy = TracePolicy(process_inputs=omit_payload)
```

如需对所有中间件应用一项策略，可配置全局默认值：

```python
from langchain.agents.middleware import configure_trace_policy, TracePolicy, omit_payload

configure_trace_policy(TracePolicy(process_inputs=omit_payload))  # pass None to clear
```

中间件自己的 `trace_policy` 会覆盖全局默认值。

## Best practices（最佳实践） {#best-practices}

1. 让每个中间件专注于一项职责。
2. 妥善处理错误，避免中间件出错导致智能体崩溃。
3. **使用合适的钩子类型**：
- 节点式钩子适用于按顺序执行的逻辑，例如日志记录和校验。
- 包装式钩子适用于控制流程，例如重试、回退和缓存。
4. 在文档中清楚说明每个自定义状态属性。
5. 集成前，先对中间件进行独立的单元测试。
6. 留意执行顺序，把关键的中间件放到列表前面。
7. 能用内置中间件时，优先使用内置中间件。

## Examples（示例） {#examples}

### Dynamic prompt（动态提示词） {#dynamic-prompt}

在运行时修改系统提示词，可以在每次调用模型之前注入上下文、特定用户的指令或其他信息。这是中间件最常见的用途之一。

通过 `ModelRequest` 的 `system_message` 字段读取和修改系统提示词。即使创建智能体时传入的 `system_prompt` 是字符串，该字段仍包含一个 [`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage) 对象。

> **Decorator（装饰器）**
>
> ```python
> from collections.abc import Callable
>
> from langchain.agents.middleware import ModelRequest, ModelResponse, wrap_model_call
> from langchain.messages import SystemMessage
>
>
> @wrap_model_call
> def add_context(
>     request: ModelRequest,
>     handler: Callable[[ModelRequest], ModelResponse],
> ) -> ModelResponse:
>     new_content = list(request.system_message.content_blocks) + [
>         {"type": "text", "text": "Additional context."}
>     ]
>     new_system_message = SystemMessage(content=new_content)
>     return handler(request.override(system_message=new_system_message))
> ```

> **Class（类）**
>
> ```python
> from collections.abc import Callable
>
> from langchain.agents.middleware import AgentMiddleware, ModelRequest, ModelResponse
>
>
> class ContextMiddleware(AgentMiddleware):
>     def wrap_model_call(
>         self,
>         request: ModelRequest,
>         handler: Callable[[ModelRequest], ModelResponse],
>     ) -> ModelResponse:
>         new_content = list(request.system_message.content_blocks) + [
>             {"type": "text", "text": "Additional context."}
>         ]
>         new_system_message = SystemMessage(content=new_content)
>         return handler(request.override(system_message=new_system_message))
> ```

> **说明**
>
> - `ModelRequest.system_message` 始终是 [`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage) 对象，即使创建智能体时传入的是 `system_prompt="string"`。
> - 无论原始内容是字符串还是列表，都可用 `SystemMessage.content_blocks` 访问表示为列表的内容块。
> - 修改系统消息时，用 `content_blocks` 追加新块，以保留已有结构。
> - 可将 [`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage) 对象直接传给 `create_agent` 的 `system_prompt` 参数，用于缓存控制等进阶场景。

### Dynamic model selection（动态选择模型） {#dynamic-model-selection}

> **Decorator（装饰器）**
>
> ```python
> from collections.abc import Callable
>
> from langchain.agents.middleware import ModelRequest, ModelResponse, wrap_model_call
> from langchain.chat_models import init_chat_model
>
> complex_model = init_chat_model("claude-sonnet-4-6")
> simple_model = init_chat_model("claude-haiku-4-5-20251001")
>
>
> @wrap_model_call
> def dynamic_model(
>     request: ModelRequest,
>     handler: Callable[[ModelRequest], ModelResponse],
> ) -> ModelResponse:
>     if len(request.messages) > 10:
>         model = complex_model
>     else:
>         model = simple_model
>     return handler(request.override(model=model))
> ```

> **Class（类）**
>
> ```python
> from collections.abc import Callable
>
> from langchain.agents.middleware import AgentMiddleware, ModelRequest, ModelResponse
> from langchain.chat_models import init_chat_model
>
> complex_model = init_chat_model("claude-sonnet-4-6")
> simple_model = init_chat_model("claude-haiku-4-5-20251001")
>
>
> class DynamicModelMiddleware(AgentMiddleware):
>     def wrap_model_call(
>         self,
>         request: ModelRequest,
>         handler: Callable[[ModelRequest], ModelResponse],
>     ) -> ModelResponse:
>         if len(request.messages) > 10:
>             model = complex_model
>         else:
>             model = simple_model
>         return handler(request.override(model=model))
> ```

### Dynamically selecting tools（动态选择工具） {#dynamically-selecting-tools}

在运行时挑选相关工具，可改善性能和准确度。本节介绍如何筛选已注册的工具。若要注册运行时发现的工具（例如来自 MCP 服务器），请参阅 [Runtime tool registration（运行时工具注册）](https://docs.langchain.com/oss/python/langchain/tools#dynamic-tool-selection)。

**优点：**

- **提示词更短**：只让模型看到相关工具，降低复杂度。
- **选择更准确**：选项变少，模型更容易选对。
- **权限控制**：可按用户的访问权限动态筛选工具。

> **Decorator（装饰器）**
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
> from typing import Callable
>
>
> @wrap_model_call
> def select_tools(
>     request: ModelRequest,
>     handler: Callable[[ModelRequest], ModelResponse],
> ) -> ModelResponse:
>     """Middleware to select relevant tools based on state/context."""
>     # Select a small, relevant subset of tools based on state/context
>     relevant_tools = select_relevant_tools(request.state, request.runtime)
>     return handler(request.override(tools=relevant_tools))
>
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=all_tools,  # All available tools need to be registered upfront
>     middleware=[select_tools],
> )
> ```

> **Class（类）**
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import AgentMiddleware, ModelRequest, ModelResponse
> from typing import Callable
>
>
> class ToolSelectorMiddleware(AgentMiddleware):
>     def wrap_model_call(
>         self,
>         request: ModelRequest,
>         handler: Callable[[ModelRequest], ModelResponse],
>     ) -> ModelResponse:
>         """Middleware to select relevant tools based on state/context."""
>         # Select a small, relevant subset of tools based on state/context
>         relevant_tools = select_relevant_tools(request.state, request.runtime)
>         return handler(request.override(tools=relevant_tools))
>
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=all_tools,  # All available tools need to be registered upfront
>     middleware=[ToolSelectorMiddleware()],
> )
> ```

### Tool call monitoring（监控工具调用） {#tool-call-monitoring}

> **Decorator（装饰器）**
>
> ```python
> from collections.abc import Callable
>
> from langchain.agents.middleware import wrap_tool_call
> from langchain.messages import ToolMessage
> from langchain.tools.tool_node import ToolCallRequest
> from langgraph.types import Command
>
>
> @wrap_tool_call
> def monitor_tool(
>     request: ToolCallRequest,
>     handler: Callable[[ToolCallRequest], ToolMessage | Command],
> ) -> ToolMessage | Command:
>     print(f"Executing tool: {request.tool_call['name']}")
>     print(f"Arguments: {request.tool_call['args']}")
>     try:
>         result = handler(request)
>         print("Tool completed successfully")
>         return result
>     except Exception as e:
>         print(f"Tool failed: {e}")
>         raise
> ```

> **Class（类）**
>
> ```python
> from collections.abc import Callable
>
> from langchain.agents.middleware import AgentMiddleware
> from langchain.messages import ToolMessage
> from langchain.tools.tool_node import ToolCallRequest
> from langgraph.types import Command
>
>
> class ToolMonitoringMiddleware(AgentMiddleware):
>     def wrap_tool_call(
>         self,
>         request: ToolCallRequest,
>         handler: Callable[[ToolCallRequest], ToolMessage | Command],
>     ) -> ToolMessage | Command:
>         print(f"Executing tool: {request.tool_call['name']}")
>         print(f"Arguments: {request.tool_call['args']}")
>         try:
>             result = handler(request)
>             print("Tool completed successfully")
>             return result
>         except Exception as e:
>             print(f"Tool failed: {e}")
>             raise
> ```

### Prompt caching (Anthropic)（Anthropic 提示词缓存） {#prompt-caching-anthropic}

使用 Anthropic 模型时，可以为结构化内容块添加缓存控制指令，从而缓存较长的系统提示词：

> **Decorator（装饰器）**
>
> ```python
> from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
> from langchain.messages import SystemMessage
> from typing import Callable
>
>
> @wrap_model_call
> def add_cached_context(
>     request: ModelRequest,
>     handler: Callable[[ModelRequest], ModelResponse],
> ) -> ModelResponse:
>     # Always work with content blocks
>     new_content = list(request.system_message.content_blocks) + [
>         {
>             "type": "text",
>             "text": "Here is a large document to analyze:\n\n<document>...</document>",
>             # content up until this point is cached
>             "cache_control": {"type": "ephemeral"}
>         }
>     ]
>
>     new_system_message = SystemMessage(content=new_content)
>     return handler(request.override(system_message=new_system_message))
> ```

> **Class（类）**
>
> ```python
> from langchain.agents.middleware import AgentMiddleware, ModelRequest, ModelResponse
> from langchain.messages import SystemMessage
> from typing import Callable
>
>
> class CachedContextMiddleware(AgentMiddleware):
>     def wrap_model_call(
>         self,
>         request: ModelRequest,
>         handler: Callable[[ModelRequest], ModelResponse],
>     ) -> ModelResponse:
>         # Always work with content blocks
>         new_content = list(request.system_message.content_blocks) + [
>             {
>                 "type": "text",
>                 "text": "Here is a large document to analyze:\n\n<document>...</document>",
>                 "cache_control": {"type": "ephemeral"}  # This content will be cached
>             }
>         ]
>
>         new_system_message = SystemMessage(content=new_content)
>         return handler(request.override(system_message=new_system_message))
> ```

**说明：**

- `ModelRequest.system_message` 始终是 [`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage) 对象，即使创建智能体时传入的是 `system_prompt="string"`。
- 无论原始内容是字符串还是列表，都可用 `SystemMessage.content_blocks` 访问表示为列表的内容块。
- 修改系统消息时，用 `content_blocks` 追加新块，以保留已有结构。
- 可将 [`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage) 对象直接传给 `create_agent` 的 `system_prompt` 参数，用于缓存控制等进阶场景。

## Additional resources（其他资源） {#additional-resources}

- [Middleware API reference（中间件 API 参考）](https://reference.langchain.com/python/langchain/middleware/)
- [Built-in middleware（内置中间件）](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
- [Testing agents（测试智能体）](https://docs.langchain.com/oss/python/langchain/test)

---

通过 MCP（Model Context Protocol，模型上下文协议），可以将[这些文档接入](https://docs.langchain.com/use-these-docs)你选用的智能体，从而实时获得基于文档的回答。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/middleware/custom.mdx)，或[向上游提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
