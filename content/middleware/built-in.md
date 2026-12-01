---
title: Prebuilt middleware
titleZh: 内置中间件
source: https://docs.langchain.com/oss/python/langchain/middleware/built-in
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt) 中查看完整的上游文档目录。

# Prebuilt middleware（内置中间件）

> 适用于智能体常见场景的内置中间件

LangChain 为常见场景提供内置中间件。每个中间件都可用于生产环境，也可按具体需求配置。

> **说明**
>
> 如果你使用 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)（`create_deep_agent`／`createDeepAgent`），请通过[定制 API](https://docs.langchain.com/oss/python/deepagents/customization#middleware) 添加中间件。

## Provider-agnostic middleware（不限提供商的中间件） {#provider-agnostic-middleware}

以下中间件适用于任意 LLM 提供商：

| 中间件 | 说明 |
| - | - |
| [Tool error（工具错误处理）](#tool-error) | 捕获工具执行异常，并转换成模型可见的错误消息。 |
| [Tool retry（工具重试）](#tool-retry) | 使用指数退避策略自动重试失败的工具调用。 |
| [Model retry（模型重试）](#model-retry) | 使用指数退避策略自动重试失败的模型调用。 |
| [Model fallback（模型回退）](#model-fallback) | 主模型失败时自动改用备用模型。 |
| [Model refusal（模型拒绝处理）](#model-refusal) | 模型拒绝时引发异常，而不把拒绝当作最终回答。 |
| [Summarization（摘要）](#summarization) | 接近词元上限时自动总结对话历史。 |
| [Human-in-the-loop（人工介入）](#human-in-the-loop) | 暂停执行，等待人工审批工具调用。 |
| [Model call limit（模型调用上限）](#model-call-limit) | 限制模型调用次数，避免成本过高。 |
| [Tool call limit（工具调用上限）](#tool-call-limit) | 通过调用次数限制控制工具执行。 |
| [PII detection（个人可识别信息检测）](#pii-detection) | 检测和处理个人可识别信息（PII）。 |
| [To-do list（待办列表）](#to-do-list) | 为智能体添加任务规划和进度跟踪能力。 |
| [LLM tool selector（LLM 工具选择器）](#llm-tool-selector) | 在调用主模型前，先用 LLM 筛选相关工具。 |
| [Model router（模型路由器）](#model-router) | 用决策模型为每次智能体运行选择模型。 |
| [Auto mode（自动模式）](#auto-mode) | 在高风险工具调用运行前，用决策模型阻止它们。 |
| [Provider tool search（提供商侧工具搜索）](#provider-tool-search) | 让提供商在服务端按需搜索工具，而不是预先提供所有工具。 |
| [Shell tool（Shell 工具）](#shell-tool) | 给智能体提供持久的 Shell 会话来执行命令。 |
| [Filesystem（文件系统）](#filesystem-middleware) | 给智能体提供文件系统，用来存放上下文和长期记忆。 |
| [Subagent（子智能体）](#subagent) | 添加创建子智能体的能力。 |
| [Rubric grading（按评分标准评估）](#rubric-grading) | 用 LLM 担任评审，让智能体自我评估、反复改进，直至满足评分标准。 |
| [File search（文件搜索）](#file-search) | 提供用于搜索文件系统的 Glob 和 Grep 工具。 |
| [Context editing（上下文编辑）](#context-editing) | 通过删减或清除工具调用记录来管理对话上下文。 |
| [LLM tool emulator（LLM 工具模拟器）](#llm-tool-emulator) | 用 LLM 模拟工具执行，供测试使用。 |

### Tool error（工具错误处理） {#tool-error}

捕获工具执行过程中抛出的异常，并把它们转换为模型能看到、可据此恢复的错误 `ToolMessage`，而不是直接中止智能体。这适用于：

- 让模型修改参数后重新发起失败的工具调用。
- 返回经过筛选、脱敏的错误消息，而不是暴露原始异常细节。
- 防止意外的工具异常导致智能体崩溃。

> **说明**
>
> 工具错误处理中间件不会自动重试失败的调用。如需重试，可将 [Tool retry（工具重试）](#tool-retry) 放在内层，即 `middleware` 列表中更靠后的位置，并设置 `on_failure="error"`，让异常能传递到工具错误处理中间件。见下方[完整示例](#tool-error-full-example)。

**API 参考：** [`ToolErrorMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware)

> **说明**
>
> `ToolErrorMiddleware` 需要 `langchain>=1.3.14`。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ToolErrorMiddleware, ToolCallRequest


def on_error(exc: Exception, request: ToolCallRequest) -> str | None:
    if isinstance(exc, ValueError):
        return f"`{request.tool_call['name']}` failed with {type(exc).__name__}."
    # propagate everything else


agent = create_agent(
    model="gpt-6.1-sol",
    tools=[your_tools],
    middleware=[ToolErrorMiddleware(on_error)],
)
```

> **配置选项**
>
> **`on_error`** `Callable[[Exception, ToolCallRequest], str | list[ContentBlock] | None]`
>
> 工具执行抛出异常时调用的同步处理函数。返回内容（`str` 或内容块列表），即可把异常转换成 `ToolMessage(status="error")`；返回 `None` 或不写返回语句，则让异常继续传播。它用于同步路径；未提供 `aon_error` 时也用于异步路径。
>
> **`aon_error`** `Callable[[Exception, ToolCallRequest], Awaitable[str | list[ContentBlock] | None]]`
>
> 可选的异步处理函数，用于异步执行路径。未提供时回退到 `on_error`。
>
> **`tools`** `list[BaseTool | str]`
>
> 可选，指定哪些工具或工具名需要错误处理。为 `None` 时应用于所有工具。

<a id="tool-error-full-example"></a>
> **工具错误处理的完整示例**
> `on_error` 处理函数会收到异常和 `ToolCallRequest`，后者包含工具调用字典及其中的工具名、参数和调用 ID。对于不打算处理的异常，返回 `None` 即可让它们照常传播。
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import ToolErrorMiddleware, ToolRetryMiddleware, ToolCallRequest
>
>
> def on_error(exc: Exception, request: ToolCallRequest) -> str | None:
>     # Surface ValueError to the model so it can correct the input
>     if isinstance(exc, ValueError):
>         return f"`{request.tool_call['name']}` failed: {type(exc).__name__}. Fix the input and retry."
>     # Let all other exceptions propagate (halts the run)
>     return None
>
>
> # Async-only usage
> async def aon_error(exc: Exception, request: ToolCallRequest) -> str | None:
>     if isinstance(exc, ConnectionError):
>         return f"Tool `{request.tool_call['name']}` encountered a connection error."
>     return None
>
>
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[search_tool, database_tool],
>     middleware=[
>         # Place retry inner so exceptions reach ToolErrorMiddleware after retries are exhausted
>         ToolErrorMiddleware(on_error=on_error, tools=["search_tool"]),
>         ToolRetryMiddleware(max_retries=3, on_failure="error"),
>     ],
> )
>
> # Async-only: pass aon_error alone (do not pass on_error)
> async_agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[api_tool],
>     middleware=[ToolErrorMiddleware(aon_error=aon_error)],
> )
> ```
>
> > **说明**
> >
> > 优先返回包含异常类型的内容，不要直接返回可能含有敏感或内部细节的原始异常消息。`on_error` 决定哪些信息会披露：只有你明确选择提供时，原始异常消息才会发送给模型。

### Tool retry（工具重试） {#tool-retry}

使用可配置的指数退避策略，自动重试失败的工具调用。它适用于：

- 处理外部 API 调用的暂时性故障。
- 改善依赖网络的工具的可靠性。
- 让智能体能从暂时性错误中恢复。

**API 参考：** [`ToolRetryMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ToolRetryMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, database_tool],
    middleware=[
        ToolRetryMiddleware(
            max_retries=3,
            backoff_factor=2.0,
            initial_delay=1.0,
        ),
    ],
)
```

> **配置选项**
>
> **`max_retries`** `number` (默认值： 2)
>
> 首次调用之后最多可重试的次数。使用默认值时，总共最多尝试 3 次。
>
> **`tools`** `list[BaseTool | str]`
>
> 可选，指定哪些工具或工具名应用重试逻辑。为 `None` 时应用于所有工具。
>
> **`retry_on`** `tuple[type[Exception], ...] | callable` (默认值： default\_retry\_on)
>
> 可指定要重试的异常类型元组，或传入一个接收异常的可调用对象，返回 `True` 表示应重试。使用 `langchain>=1.3.16` 时，默认重试可重试的[模型错误](https://docs.langchain.com/oss/python/langchain/models#model-exceptions)和所有未分类的异常，不再重试标记为不可重试的模型错误。
>
> **`on_failure`** `string | callable` (默认值： continue)
>
> 所有重试均失败时的行为。可选项：
>
> - `'continue'`（默认）：返回带有错误详情的 `ToolMessage`，让 LLM 处理失败。
> - `'error'`：重新抛出异常，停止智能体执行。
> - 自定义可调用对象：接收异常，返回作为 `ToolMessage` 内容的字符串。
>
> **已弃用的值：** `'return_message'`（改用 `'continue'`）和 `'raise'`（改用 `'error'`）。
>
> **`backoff_factor`** `number` (默认值： 2.0)
>
> 指数退避的乘数。每次重试等待 `initial_delay * (backoff_factor ** retry_number)` 秒。若要使用固定延迟，设为 `0.0`。
>
> **`initial_delay`** `number` (默认值： 1.0)
>
> 首次重试前等待的秒数。
>
> **`max_delay`** `number` (默认值： 60.0)
>
> 两次重试之间的最大等待秒数，用来限制指数退避的增长。
>
> **`jitter`** `boolean` (默认值： true)
>
> 是否给等待时间加上随机抖动（`±25%`），以避免大量请求同时重试而造成惊群效应。

> **完整示例**
>
> 此中间件会用指数退避策略自动重试失败的工具调用。
>
> **主要配置：**
>
> - `max_retries`：重试次数（默认值：2）。
> - `backoff_factor`：指数退避乘数（默认值：2.0）。
> - `initial_delay`：初始延迟秒数（默认值：1.0）。
> - `max_delay`：延迟上限秒数（默认值：60.0）。
> - `jitter`：是否加入随机抖动（默认值：`True`）。
>
> **失败处理：**
>
> - `on_failure='continue'`（默认）：返回错误消息。
> - `on_failure='error'`：重新抛出异常。
> - 自定义函数：由该函数返回错误消息。
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import ToolRetryMiddleware
>
>
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[search_tool, database_tool, api_tool],
>     middleware=[
>         ToolRetryMiddleware(
>             max_retries=3,
>             backoff_factor=2.0,
>             initial_delay=1.0,
>             max_delay=60.0,
>             jitter=True,
>             tools=["api_tool"],
>             retry_on=(ConnectionError, TimeoutError),
>             on_failure="continue",
>         ),
>     ],
> )
> ```

### Model retry（模型重试） {#model-retry}

使用可配置的指数退避策略，自动重试失败的模型调用。它适用于：

- 处理模型 API 调用的暂时性故障。
- 改善依赖网络的模型请求的可靠性。
- 让智能体能从暂时性的模型错误中恢复。

**API 参考：** [`ModelRetryMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelRetryMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, database_tool],
    middleware=[
        ModelRetryMiddleware(
            max_retries=3,
            backoff_factor=2.0,
            initial_delay=1.0,
        ),
    ],
)
```

> **配置选项**
>
> **`max_retries`** `number` (默认值： 2)
>
> 首次调用之后最多可重试的次数。使用默认值时，总共最多尝试 3 次。
>
> **`retry_on`** `tuple[type[Exception], ...] | callable` (默认值： default\_retry\_on)
>
> 可指定要重试的异常类型元组，或传入一个接收异常的可调用对象，返回 `True` 表示应重试。使用 `langchain>=1.3.16` 时，默认重试可重试的[模型错误](https://docs.langchain.com/oss/python/langchain/models#model-exceptions)和所有未分类的异常，不再重试标记为不可重试的模型错误。
>
> **`on_failure`** `string | callable` (默认值： continue)
>
> 所有重试均失败时的行为。可选项：
>
> - `'continue'`（默认）：返回带有错误详情的 `AIMessage`，让智能体有机会处理失败。
> - `'error'`：重新抛出异常，停止智能体执行。
> - 自定义可调用对象：接收异常，返回作为 `AIMessage` 内容的字符串。
>
> **`backoff_factor`** `number` (默认值： 2.0)
>
> 指数退避的乘数。每次重试等待 `initial_delay * (backoff_factor ** retry_number)` 秒。若要使用固定延迟，设为 `0.0`。
>
> **`initial_delay`** `number` (默认值： 1.0)
>
> 首次重试前等待的秒数。
>
> **`max_delay`** `number` (默认值： 60.0)
>
> 两次重试之间的最大等待秒数，用来限制指数退避的增长。
>
> **`jitter`** `boolean` (默认值： true)
>
> 是否给等待时间加上随机抖动（`±25%`），以避免惊群效应。

> **完整示例**
>
> 此中间件会用指数退避策略自动重试失败的模型调用。
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import ModelRetryMiddleware
>
>
> # Basic usage with default settings (2 retries, exponential backoff)
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[search_tool],
>     middleware=[ModelRetryMiddleware()],
> )
>
> # Custom exception filtering
> class TimeoutError(Exception):
>     """Custom exception for timeout errors."""
>     pass
>
> class ConnectionError(Exception):
>     """Custom exception for connection errors."""
>     pass
>
> # Retry specific exceptions only
> retry = ModelRetryMiddleware(
>     max_retries=4,
>     retry_on=(TimeoutError, ConnectionError),
>     backoff_factor=1.5,
> )
>
>
> def should_retry(error: Exception) -> bool:
>     # Only retry on rate limit errors
>     if isinstance(error, TimeoutError):
>         return True
>     # Or check for specific HTTP status codes
>     if hasattr(error, "status_code"):
>         return error.status_code in (429, 503)
>     return False
>
> retry_with_filter = ModelRetryMiddleware(
>     max_retries=3,
>     retry_on=should_retry,
> )
>
> # Return error message instead of raising
> retry_continue = ModelRetryMiddleware(
>     max_retries=4,
>     on_failure="continue",  # Return AIMessage with error instead of raising
> )
>
> # Custom error message formatting
> def format_error(error: Exception) -> str:
>     return f"Model call failed: {error}. Please try again later."
>
> retry_with_formatter = ModelRetryMiddleware(
>     max_retries=4,
>     on_failure=format_error,
> )
>
> # Constant backoff (no exponential growth)
> constant_backoff = ModelRetryMiddleware(
>     max_retries=5,
>     backoff_factor=0.0,  # No exponential growth
>     initial_delay=2.0,  # Always wait 2 seconds
> )
>
> # Raise exception on failure
> strict_retry = ModelRetryMiddleware(
>     max_retries=2,
>     on_failure="error",  # Re-raise exception instead of returning message
> )
> ```

### Model fallback（模型回退） {#model-fallback}

主模型失败时自动改用备用模型。这适用于：

- 让智能体在模型服务中断时也能运行。
- 回退到费用较低的模型，以控制成本。
- 在 OpenAI、Anthropic 等提供商之间配置冗余。

**API 参考：** [`ModelFallbackMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelFallbackMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    middleware=[
        ModelFallbackMiddleware(
            "gpt-5.4-mini",
            "claude-sonnet-4-6",
        ),
    ],
)
```

可观看[视频指南](https://www.youtube.com/watch?v=8rCRO0DUeIM)，了解模型回退中间件如何工作。

> **配置选项**
>
> **`first_model`** `string | BaseChatModel` *必填*
>
> 主模型失败后第一个尝试的备用模型。可以是模型标识字符串（如 `'openai:gpt-5.4-mini'`）或 `BaseChatModel` 实例。
>
> **`*additional_models`** `string | BaseChatModel`
>
> 前面的模型失败后，按顺序尝试的其他备用模型。

### Model refusal（模型拒绝处理） {#model-refusal}

> **说明**
>
> `ModelRefusalMiddleware` 需要 `langchain>=1.4.9`。

模型拒绝请求时，引发 [`ModelRefusalError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError)，而不是把拒绝当作智能体的最终回答。提供商会把拒绝（例如因安全政策而拒绝）作为成功响应返回；若无此中间件，智能体会当作运行成功而结束。它适用于：

- 模型拒绝时，明确将该次运行标记为失败。
- 使用 [Model fallback（模型回退）](#model-fallback)，在另一个模型上重试被拒绝的请求。

中间件检查每次模型响应是否包含 [`refusal` 内容块](https://docs.langchain.com/oss/python/langchain/messages#content-block-reference)，OpenAI、Anthropic 和 Gemini 的模型都会生成这种块。它还会捕获在结构化 `response_format` 下无法解析的拒绝响应，但不能识别模型以普通文本写出的拒绝。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelFallbackMiddleware, ModelRefusalMiddleware

agent = create_agent(
    model="claude-sonnet-5-5",
    tools=[],
    middleware=[
        ModelFallbackMiddleware("gpt-6.1-sol"),
        ModelRefusalMiddleware(),
    ],
)
```

把 [`ModelRefusalMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware) 排在 [`ModelFallbackMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware) 后面，让回退中间件能捕获异常并用下一个模型重试。`ModelRetryMiddleware` 不会重试拒绝请求。使用流式传输时，模型在拒绝前发出的文字，可能会在中间件抛出异常前抵达客户端。

#### Handle a refusal（处理拒绝） {#handle-a-refusal}

你可以选择模型拒绝时应用的处理方式：

> **捕获错误并继续**
>
> 在调用智能体的位置捕获 [`ModelRefusalError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError)。拒绝响应不会保存到线程中，因此下一条消息可以在同一个模型或其他模型上照常继续对话：
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import ModelRefusalMiddleware
> from langchain_core.exceptions import ModelRefusalError
> from langgraph.checkpoint.memory import InMemorySaver
>
> agent = create_agent(
>     model="claude-sonnet-5-5",
>     tools=[],
>     middleware=[ModelRefusalMiddleware()],
>     checkpointer=InMemorySaver(),
> )
> config = {"configurable": {"thread_id": "1"}}
>
> try:
>     agent.invoke({"messages": [{"role": "user", "content": "..."}]}, config)
> except ModelRefusalError as error:
>     print(error)  # Tell the user the request was refused
>
> # The thread is still usable
> agent.invoke({"messages": [{"role": "user", "content": "Try something else"}]}, config)
> ```

> **回退到另一个模型**
>
> 如上例所示，把 [`ModelFallbackMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware) 放在 `ModelRefusalMiddleware` 前面。模型拒绝后，会用下一个模型重试，该模型既可来自同一提供商，也可来自其他提供商。备用模型仍可能拒绝同一个请求，因此请结合其他方案处理所有模型都拒绝的情况。

> **所有备用模型拒绝后回复用户**
>
> 若所有模型都拒绝时要向用户回复，而不是让运行失败，请在 `ModelFallbackMiddleware` 前添加一个捕获此异常的中间件：
>
> ```python
> from typing import Callable
>
> from langchain.agents import create_agent
> from langchain.agents.middleware import (
>     ModelFallbackMiddleware,
>     ModelRefusalMiddleware,
>     ModelRequest,
>     ModelResponse,
>     wrap_model_call,
> )
> from langchain.messages import AIMessage
> from langchain_core.exceptions import ModelRefusalError
>
>
> @wrap_model_call
> def reply_on_refusal(
>     request: ModelRequest,
>     handler: Callable[[ModelRequest], ModelResponse],
> ) -> ModelResponse:
>     try:
>         return handler(request)
>     except ModelRefusalError:
>         # Every model refused: reply to the user instead of failing the run
>         return ModelResponse(result=[AIMessage("I cannot help with that request.")])
>
>
> agent = create_agent(
>     model="claude-sonnet-5-5",
>     tools=[],
>     middleware=[
>         reply_on_refusal,
>         ModelFallbackMiddleware("gpt-6.1-sol"),
>         ModelRefusalMiddleware(),
>     ],
> )
> ```
>
> 当 `claude-sonnet-5-5` 拒绝时，请求回退到 `gpt-6.1-sol`。如果它也拒绝，`reply_on_refusal` 将返回消息。

> **编写自定义处理逻辑**
>
> 如需将拒绝记录到状态中，或调用 `interrupt()` 让人工判断如何继续，可以不使用 `ModelRefusalMiddleware`，而在自定义中间件中检查每次响应是否有 [`refusal` 内容块](https://docs.langchain.com/oss/python/langchain/messages#content-block-reference)。参阅 [Custom middleware（自定义中间件）](https://docs.langchain.com/oss/python/langchain/middleware/custom)。

### Summarization（摘要） {#summarization}

接近词元上限时自动总结对话历史，保留近期消息并压缩更早的上下文。这适用于：

- 超出上下文窗口的长时间对话。
- 历史记录较多的多轮对话。
- 有必要保留完整对话上下文的应用。

> **说明**
>
> 摘要是面向文本的上下文压缩，不会缩放、降采样或以其他方式压缩图像、音频或视频数据。`keep` 保留的近期消息仍包含原始多模态块；更早的多模态消息一旦被总结，就只以生成的文本摘要表示。如果应用涉及大量图像，请将媒体存放在文件系统或对象存储中，在消息历史中传递 URL 或文件引用。

**API 参考：** [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import SummarizationMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[your_weather_tool, your_calculator_tool],
    middleware=[
        SummarizationMiddleware(
            model="gpt-5.4-mini",
            trigger=("tokens", 4000),
            keep=("messages", 20),
        ),
    ],
)
```

> **配置选项**
>
> > **提示**
> >
> > 使用 `langchain>=1.1` 时，下面 `trigger` 和 `keep` 的 `fraction` 条件依赖聊天模型的[配置数据](https://docs.langchain.com/oss/python/langchain/models#model-profiles)。如果没有这些数据，请改用其他条件或手动指定：
> >
> > ```python
> > from langchain.chat_models import init_chat_model
> >
> > custom_profile = {
> >     "max_input_tokens": 100_000,
> >     # ...
> > }
> > model = init_chat_model("gpt-6.1-sol", profile=custom_profile)
> > ```
>
> **`model`** `string | BaseChatModel` *必填*
>
> 用于生成摘要的模型。可以是模型标识字符串（如 `'openai:gpt-5.4-mini'`）或 `BaseChatModel` 实例。详情见 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)。
>
> **`trigger`** `ContextSize | TriggerClause | list[ContextSize | TriggerClause] | None`
>
> 触发摘要的条件。可以是：
>
> - 一个 [`ContextSize`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextSize) 元组：必须满足指定阈值。
> - 一个 [`TriggerClause`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/TriggerClause) 字典：必须满足其中的所有阈值，即“且”逻辑。
> - 包含上述一种或两种形式的列表：任一项满足即可，即“或”逻辑。
>
> 支持的阈值类型：
>
> - `fraction`（浮点数）：模型上下文容量的比例（0 到 1）。
> - `tokens`（整数）：词元绝对数量。
> - `messages`（整数）：消息条数。
>
> 一个 [`ContextSize`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextSize) 元组恰好指定一个阈值。一个 [`TriggerClause`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/TriggerClause) 字典可包含一个或多个阈值，例如 `{"tokens": 4000, "messages": 10}`，字典中的所有阈值都必须满足。
>
> 每个 [`TriggerClause`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/TriggerClause) 字典至少应指定一个阈值。未提供 `trigger` 时，不会自动触发摘要。
>
> 更多信息见 [`ContextSize`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextSize) 和 [`TriggerClause`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/TriggerClause) 的 API 参考。
>
> **`keep`** `ContextSize` (默认值： ('messages', 20))
>
> 摘要后要保留的上下文数量。仅可指定一项：
>
> - `fraction`（浮点数）：保留的模型上下文容量比例（0 到 1）。
> - `tokens`（整数）：保留的词元绝对数量。
> - `messages`（整数）：保留的近期消息条数。
>
> 更多信息见 [`ContextSize`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextSize) API 参考。
>
> **`token_counter`** `function`
>
> 自定义词元计数函数。默认基于字符计数。
>
> **`summary_prompt`** `string`
>
> 生成摘要的自定义提示词模板。未提供时使用内置模板。模板中应包含 `{messages}` 占位符，用于插入对话历史。
>
> **`trim_tokens_to_summarize`** `number` (默认值： 4000)
>
> 生成摘要时的最大词元数。生成前会裁剪消息，使其不超过此上限。
>
> **`summary_prefix`** `string` *已弃用*
>
> **已弃用：**改用 `summary_prompt` 提供完整提示词。
>
> **`max_tokens_before_summary`** `number` *已弃用*
>
> **已弃用：**改用 `trigger: ("tokens", value)`。它指定触发摘要的词元数阈值。
>
> **`messages_to_keep`** `number` *已弃用*
>
> **已弃用：**改用 `keep: ("messages", value)`。它指定要保留的近期消息条数。

> **完整示例**
>
> 摘要中间件监控消息的词元数，达到阈值后自动总结较早的消息。
>
> **触发条件**决定何时生成摘要：
>
> - 单一阈值：达到该阈值时触发。
> - 含多个阈值的条件子句：只有所有阈值均达到时才触发，即“且”逻辑。
> - 条件列表：任一条件满足时触发，即“或”逻辑。
> - 每个阈值可用 `fraction`（模型上下文容量比例）、`tokens`（词元绝对数量）或 `messages`（消息条数）表示。
>
> **保留条件**决定保留多少上下文，只可选择一项：
>
> - `fraction`：保留的模型上下文容量比例。
> - `tokens`：保留的词元绝对数量。
> - `messages`：保留的近期消息条数。
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import SummarizationMiddleware
>
>
> # Single condition: trigger if tokens >= 4000
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[your_weather_tool, your_calculator_tool],
>     middleware=[
>         SummarizationMiddleware(
>             model="gpt-5.4-mini",
>             trigger=("tokens", 4000),
>             keep=("messages", 20),
>         ),
>     ],
> )
>
> # Multiple conditions: trigger if number of tokens >= 3000 OR messages >= 6
> agent2 = create_agent(
>     model="gpt-6.1-sol",
>     tools=[your_weather_tool, your_calculator_tool],
>     middleware=[
>         SummarizationMiddleware(
>             model="gpt-5.4-mini",
>             trigger=[
>                 ("tokens", 3000),
>                 ("messages", 6),
>             ],
>             keep=("messages", 20),
>         ),
>     ],
> )
>
> # AND logic: trigger only when tokens >= 4000 AND messages >= 10
> agent3 = create_agent(
>     model="gpt-6.1-sol",
>     tools=[your_weather_tool, your_calculator_tool],
>     middleware=[
>         SummarizationMiddleware(
>             model="gpt-5.4-mini",
>             trigger={"tokens": 4000, "messages": 10},
>             keep=("messages", 20),
>         ),
>     ],
> )
>
> # Combine AND and OR: trigger if (tokens >= 5000 AND messages >= 3)
> # OR (tokens >= 3000 AND messages >= 6)
> agent4 = create_agent(
>     model="gpt-6.1-sol",
>     tools=[your_weather_tool, your_calculator_tool],
>     middleware=[
>         SummarizationMiddleware(
>             model="gpt-5.4-mini",
>             trigger=[
>                 {"tokens": 5000, "messages": 3},
>                 {"tokens": 3000, "messages": 6},
>             ],
>             keep=("messages", 20),
>         ),
>     ],
> )
>
> # Using fractional limits
> agent5 = create_agent(
>     model="gpt-6.1-sol",
>     tools=[your_weather_tool, your_calculator_tool],
>     middleware=[
>         SummarizationMiddleware(
>             model="gpt-5.4-mini",
>             trigger=("fraction", 0.8),
>             keep=("fraction", 0.3),
>         ),
>     ],
> )
> ```

### Human-in-the-loop（人工介入） {#human-in-the-loop}

执行工具调用前先暂停智能体，以便人工批准、修改或拒绝。[Human-in-the-loop（人工介入）](https://docs.langchain.com/oss/python/langchain/human-in-the-loop)适用于：

- 需要人工批准的高影响操作，例如写入数据库或进行金融交易。
- 必须接受人工监督的合规流程。
- 需要人工反馈来引导智能体的长时间对话。

**API 参考：** [`HumanInTheLoopMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware)

默认每轮模型调用只暂停一次。设置 `interrupt_mode="per_call"` 可为每个工具调用分别暂停，并根据各自的 ID 响应中断。参阅[设置中断模式](https://docs.langchain.com/oss/python/langchain/human-in-the-loop#set-the-interrupt-mode)。

> **警告**
>
> 人工介入中间件需要一个 [checkpointer（检查点保存器）](https://docs.langchain.com/oss/python/langgraph/checkpointers#checkpoints)，以跨中断保留状态。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langgraph.checkpoint.memory import InMemorySaver


def your_read_email_tool(email_id: str) -> str:
    """Mock function to read an email by its ID."""
    return f"Email content for ID: {email_id}"

def your_send_email_tool(recipient: str, subject: str, body: str) -> str:
    """Mock function to send an email."""
    return f"Email sent to {recipient} with subject '{subject}'"

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[your_read_email_tool, your_send_email_tool],
    checkpointer=InMemorySaver(),
    middleware=[
        HumanInTheLoopMiddleware(
            interrupt_on={
                "your_send_email_tool": {
                    "allowed_decisions": ["approve", "edit", "reject"],
                },
                "your_read_email_tool": False,
            }
        ),
    ],
)
```

> **提示**
>
> 完整示例、配置选项及集成模式见[人工介入文档](https://docs.langchain.com/oss/python/langchain/human-in-the-loop)。

可观看[视频指南](https://www.youtube.com/watch?v=SpfT6-YAVPk)，了解人工介入中间件如何工作。

### Model call limit（模型调用上限） {#model-call-limit}

限制模型调用次数，以防止无限循环或成本过高。这适用于：

- 防止失控的智能体发出过多 API 调用。
- 在生产部署中执行成本控制。
- 在特定调用次数预算内测试智能体的行为。

**API 参考：** [`ModelCallLimitMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelCallLimitMiddleware
from langgraph.checkpoint.memory import InMemorySaver

agent = create_agent(
    model="gpt-6.1-sol",
    checkpointer=InMemorySaver(),  # Required for thread limiting
    tools=[],
    middleware=[
        ModelCallLimitMiddleware(
            thread_limit=10,
            run_limit=5,
            exit_behavior="end",
        ),
    ],
)
```

可观看[视频指南](https://www.youtube.com/watch?v=nJEER0uaNkE)，了解模型调用上限中间件如何工作。

> **配置选项**
>
> **`thread_limit`** `number`
>
> 一个线程所有运行中的最大模型调用次数。默认无限制。
>
> **`run_limit`** `number`
>
> 每次调用内的最大模型调用次数。默认无限制。
>
> **`exit_behavior`** `string` (默认值： end)
>
> 达到上限时的行为：`'end'`（正常结束）或 `'error'`（抛出异常）。

### Tool call limit（工具调用上限） {#tool-call-limit}

限制调用次数来控制智能体执行，可以对所有工具施加全局限制，也可以只限制特定工具。这适用于：

- 防止对昂贵的外部 API 调用过多。
- 限制网页搜索或数据库查询。
- 对特定工具的使用施加速率限制。
- 防止智能体循环失控。

**API 参考：** [`ToolCallLimitMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ToolCallLimitMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, database_tool],
    middleware=[
        # Global limit
        ToolCallLimitMiddleware(thread_limit=20, run_limit=10),
        # Tool-specific limit
        ToolCallLimitMiddleware(
            tool_name="search",
            thread_limit=5,
            run_limit=3,
        ),
    ],
)
```

可观看[视频指南](https://www.youtube.com/watch?v=6gYlaJJ8t0w)，了解工具调用上限中间件如何工作。

> **配置选项**
>
> **`tool_name`** `string`
>
> 要限制的特定工具名称。未提供时，上限**全局适用于所有工具**。
>
> **`thread_limit`** `number`
>
> 一个线程（对话）所有运行中的最大工具调用次数。使用相同线程 ID 的多次调用共享此计数，需要检查点保存器来保留状态。`None` 表示不设线程上限。
>
> **`run_limit`** `number`
>
> 一次调用的最大工具调用次数，即从一条用户消息到生成响应这一轮。收到新的用户消息时重置。`None` 表示不设单次运行上限。
>
> **说明：**必须至少指定 `thread_limit` 或 `run_limit` 中的一项。
>
> **`exit_behavior`** `string` (默认值： continue)
>
> 达到上限时的行为：
>
> - `'continue'`（默认）：阻止超限的工具调用并返回错误，允许其他工具和模型继续。模型根据错误消息判断何时结束。
> - `'error'`：抛出 `ToolCallLimitExceededError`，立即停止执行。
> - `'end'`：立即停止执行，并为超限的工具调用返回 `ToolMessage` 与一条 AI 消息。仅在限制单个工具时可用；如其他工具还有待处理调用，则抛出 `NotImplementedError`。

> **完整示例**
>
> 可指定下列上限：
>
> - **线程上限**：一次对话中所有运行的总调用次数上限，需要检查点保存器。
> - **单次运行上限**：每次调用的次数上限，每轮重置。
>
> 退出行为：
>
> - `'continue'`（默认）：阻止超限的调用并返回错误，智能体继续运行。
> - `'error'`：立即抛出异常。
> - `'end'`：返回 `ToolMessage` 和 AI 消息后停止，仅适用于单工具场景。
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import ToolCallLimitMiddleware
>
>
> global_limiter = ToolCallLimitMiddleware(thread_limit=20, run_limit=10)
> search_limiter = ToolCallLimitMiddleware(tool_name="search", thread_limit=5, run_limit=3)
> database_limiter = ToolCallLimitMiddleware(tool_name="query_database", thread_limit=10)
> strict_limiter = ToolCallLimitMiddleware(tool_name="scrape_webpage", run_limit=2, exit_behavior="error")
>
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[search_tool, database_tool, scraper_tool],
>     middleware=[global_limiter, search_limiter, database_limiter, strict_limiter],
> )
> ```

### PII detection（个人可识别信息检测） {#pii-detection}

按可配置的策略检测和处理对话中的个人可识别信息（PII）。这适用于：

- 有合规要求的医疗和金融应用。
- 需要对日志脱敏的客服智能体。
- 任何处理用户敏感数据的应用。

> **说明**
>
> 设置 `apply_to_output=True` 后，`PIIMiddleware` 还会通过注册的流转换器遮盖流式传输中的文本增量、工具调用参数、工具输出和状态快照。需要 `langchain>=1.3.2`。参阅[在中间件上注册转换器](https://docs.langchain.com/oss/python/langchain/event-streaming#register-transformers-on-middleware)。
>
> 流转换器会暂存各文本块、工具调用参数和工具输出的最后 128 个字符，直到更多文本抵达或当前块结束，再对暂存文本与新到的增量运行检测。只要整个匹配不超过 128 个字符，即使横跨两个增量，也能在任何部分发送前被检测到。请将自定义检测器的匹配长度控制在 128 个字符以内；超过此长度时，匹配的开头可能在其余部分抵达前就已经发出。背景信息见 [OWASP AI Exchange：敏感输出处理](https://owaspai.org/go/sensitiveoutputhandling)和 [Split-Boundary Leaks in Streaming Guardrails（流式护栏中的跨边界泄漏）](https://doi.org/10.5281/zenodo.22909585)。

**API 参考：** [`PIIMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    middleware=[
        PIIMiddleware("email", strategy="redact", apply_to_input=True),
        PIIMiddleware("credit_card", strategy="mask", apply_to_input=True),
    ],
)
```

#### Custom PII types（自定义 PII 类型） {#custom-pii-types}

可通过 `detector` 参数创建自定义 PII 类型，检测内置类型之外、符合特定场景的模式。

**创建自定义检测器的三种方式：**

1. **正则表达式字符串**：执行简单的模式匹配。

2. **自定义函数**：执行包含校验的复杂检测逻辑。

```python
import re

from langchain.agents import create_agent
from langchain.agents.middleware import PIIMatch, PIIMiddleware


# Method 1: Regex pattern string
agent1 = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    middleware=[
        PIIMiddleware(
            "api_key",
            detector=r"sk-[a-zA-Z0-9]{32}",
            strategy="block",
        ),
    ],
)

# Method 2: Compiled regex pattern
agent2 = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    middleware=[
        PIIMiddleware(
            "phone_number",
            detector=re.compile(r"\+?\d{1,3}[\s.-]?\d{3,4}[\s.-]?\d{4}"),
            strategy="mask",
        ),
    ],
)

# Method 3: Custom detector function
def detect_ssn(content: str) -> list[PIIMatch]:
    """Detect SSNs with validation."""
    matches: list[PIIMatch] = []
    pattern = r"\d{3}-\d{2}-\d{4}"
    for match in re.finditer(pattern, content):
        ssn = match.group(0)
        # Validate: first 3 digits shouldn't be 000, 666, or 900-999
        first_three = int(ssn[:3])
        if first_three not in [0, 666] and not (900 <= first_three <= 999):
            matches.append({
                "type": "ssn",
                "value": ssn,
                "start": match.start(),
                "end": match.end(),
            })
    return matches

agent3 = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    middleware=[
        PIIMiddleware(
            "ssn",
            detector=detect_ssn,
            strategy="hash",
        ),
    ],
)
```

**自定义检测函数的签名：**

检测函数须接收一个表示内容的字符串，并返回匹配结果：

返回值是一个 `PIIMatch` 对象列表：

```python
from langchain.agents.middleware import PIIMatch


def detector(content: str) -> list[PIIMatch]:
    return [
        {
            "type": "custom_type",
            "value": "matched_text",
            "start": 0,
            "end": 12,
        },
        # ... more matches
    ]
```

> **提示**
>
> 关于自定义检测器：
>
> - 简单模式可以使用正则表达式字符串。
> - 需要标志（例如忽略大小写）时，使用正则表达式对象。
> - 需要超出模式匹配的校验逻辑时，使用自定义函数。
> - 自定义函数可以完全控制检测逻辑，实现复杂的校验规则。

> **配置选项**
>
> **`pii_type`** `string` *必填*
>
> 要检测的 PII 类型。可以使用内置类型（`email`、`credit_card`、`ip`、`mac_address`、`url`），也可传入自定义类型名称。
>
> **`strategy`** `string` (默认值： redact)
>
> 如何处理检测到的 PII。可选项：
>
> - `'block'`：检测到时抛出异常。
> - `'redact'`：替换为 `[REDACTED_{PII_TYPE}]`。
> - `'mask'`：局部掩码，例如 `****-****-****-1234`。
> - `'hash'`：替换为确定性哈希值。
>
> **`detector`** `function | regex`
>
> 自定义检测函数或正则表达式。未提供时，对应 PII 类型使用内置检测器。
>
> **`apply_to_input`** `boolean` (默认值： True)
>
> 调用模型前检查用户消息。
>
> **`apply_to_output`** `boolean` (默认值： False)
>
> 调用模型后检查 AI 消息。使用 `langchain>=1.3.2` 时，也会通过已注册的流转换器遮盖流式传输中的文本增量、工具调用参数、工具输出和状态快照。参阅[事件流](https://docs.langchain.com/oss/python/langchain/event-streaming#register-transformers-on-middleware)。
>
> **`apply_to_tool_results`** `boolean` (默认值： False)
>
> 执行工具后检查工具结果消息。

### To-do list（待办列表） {#to-do-list}

为智能体提供任务规划和进度跟踪能力，以处理复杂的多步任务。这适用于：

- 需要协调多个工具的复杂多步任务。
- 需要让人看见进度的长时间运行任务。

> **说明**
>
> 此中间件会自动为智能体提供 `write_todos` 工具和系统提示词，帮助智能体规划任务。

**API 参考：** [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[read_file, write_file, run_tests],
    middleware=[TodoListMiddleware()],
)
```

可观看[视频指南](https://www.youtube.com/watch?v=yTWocbVKQxw)，了解待办列表中间件如何工作。

> **配置选项**
>
> **`system_prompt`** `string`
>
> 指导待办清单用法的自定义系统提示词。未提供时使用内置提示词。
>
> **`tool_description`** `string`
>
> `write_todos` 工具的自定义说明。未提供时使用内置说明。

### LLM tool selector（LLM 工具选择器） {#llm-tool-selector}

调用主模型前，先用 LLM 智能筛选相关工具。这适用于：

- 智能体有 10 个以上工具，但对单次查询来说大部分用不上。
- 筛掉不相关的工具，以减少词元用量。
- 帮助模型聚焦，提高准确度。

此中间件通过结构化输出，让 LLM 为当前查询挑选最相关的工具。结构化输出模式定义了可用工具的名称和说明。模型提供商通常会在后台把这些结构化输出信息加入系统提示词。

**API 参考：** [`LLMToolSelectorMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/LLMToolSelectorMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import LLMToolSelectorMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[tool1, tool2, tool3, tool4, tool5, ...],
    middleware=[
        LLMToolSelectorMiddleware(
            model="gpt-5.4-mini",
            max_tools=3,
            always_include=["search"],
        ),
    ],
)
```

> **配置选项**
>
> **`model`** `string | BaseChatModel`
>
> 用于选择工具的模型。可以是模型标识字符串（如 `'openai:gpt-5.4-mini'`）或 `BaseChatModel` 实例。详情见 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)。
>
> 默认为智能体的主模型。
>
> **`system_prompt`** `string`
>
> 给选择模型的指令。未提供时使用内置提示词。
>
> **`max_tools`** `number`
>
> 最多可选的工具数。若模型选出的工具超过此数，则只用前 `max_tools` 个。未指定时无上限。
>
> **`always_include`** `list[string]`
>
> 不论筛选结果如何，都纳入这些工具名称。它们不计入 `max_tools` 上限。

### Model router（模型路由器） {#model-router}

> **说明**
>
> `ModelRouterMiddleware` 目前是测试版，需要 `langchain>=1.5.0`。其 API 可能调整，恕不另行通知。

用决策模型为智能体的每次运行选择模型。运行开始前，中间件让决策模型根据最新一条人工消息，从已命名的 `ModelChoice` 条目中选择一项。该次运行中的所有模型调用均使用选中的模型，选择结果以 `model_route` 存入智能体状态。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelChoice, ModelRouterMiddleware
from langchain_typesafe import TypeSafeClassifier

router = ModelRouterMiddleware(
    classifier=TypeSafeClassifier(),
    choices={
        "fast": ModelChoice(
            model="openai:gpt-6-luna",
            criteria="Direct lookups, extraction, and localized changes with explicit targets.",
        ),
        "powerful": ModelChoice(
            model="openai:gpt-6.1-sol",
            criteria="Architecture, novel root-cause reasoning, and high-stakes decisions.",
        ),
    },
    instructions="Choose the least costly model that can complete the task safely.",
)

agent = create_agent("openai:gpt-6-luna", middleware=[router])
```

### Auto mode（自动模式） {#auto-mode}

> **说明**
>
> `AutoModeMiddleware` 目前是测试版，需要 `langchain>=1.5.0`。其 API 可能调整，恕不另行通知。

用决策模型拦截有风险的工具调用。每次调用你列出的工具前，中间件会请决策模型判断此调用有风险或未获用户授权的概率。概率达到 `0.5` 时，返回错误 `ToolMessage`，不执行调用。未列出的工具不做风险判断。自动模式会阻止调用；如果要让人审批，请使用 [Human-in-the-loop（人工介入）](#human-in-the-loop)。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import AutoModeMiddleware
from langchain.tools import tool
from langchain_typesafe import TypeSafeClassifier


@tool
def delete_all_backups() -> str:
    """Delete every backup. This action cannot be undone."""
    return "Backups deleted."


agent = create_agent(
    "openai:gpt-6.1-sol",
    tools=[delete_all_backups],
    middleware=[
        AutoModeMiddleware(
            tools=[delete_all_backups],
            classifier=TypeSafeClassifier(),
        )
    ],
)
```

### Provider tool search（提供商侧工具搜索） {#provider-tool-search}

将选定工具交给模型提供商的服务端工具搜索按需加载，让模型按需发现工具，无需一开始拿到所有工具的模式。这适用于：

- 工具较多时，减少上下文膨胀。
- 只提供相关的工具，提高选择准确度。

> **说明**
>
> 需要支持服务端工具搜索的模型：Anthropic（Claude Sonnet 4+、Opus 4+、Haiku 4.5+）或 OpenAI（gpt-5.5+）。其他提供商会引发 `ValueError`。

**API 参考：** [`ProviderToolSearchMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ProviderToolSearchMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ProviderToolSearchMiddleware

agent = create_agent(
    model="anthropic:claude-opus-4-8",
    tools=[get_weather, lookup_order],
    middleware=[
        ProviderToolSearchMiddleware(searchable_tools=["lookup_order"]),
    ],
)
```

> **配置选项**
>
> **`searchable_tools`** `list[str | BaseTool]`
>
> 交由提供商侧工具搜索按需加载的工具，可按名称或实例指定。提供商搜索找到它们之前，不会把这些工具传给模型。用 `extras={"defer_loading": True}` 构造的工具无论如何都按需加载；省略 `searchable_tools` 时，只有这些预先标记的工具按需加载。

> **完整示例**
>
> 此中间件让 `searchable_tools` 中所有工具都采用延迟加载和搜索。工具也可以在构造时通过 `extras={"defer_loading": True}` 启用按需加载。
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import ProviderToolSearchMiddleware
> from langchain.tools import tool
>
>
> # Marked `defer_loading` at construction, so it's deferred on its own —
> # no need to list it in `searchable_tools`.
> @tool(extras={"defer_loading": True})
> def send_email(to: str) -> str:
>     """Send an email."""
>     return "sent"
>
>
> agent = create_agent(
>     model="anthropic:claude-opus-4-8",
>     tools=[send_email],
>     middleware=[ProviderToolSearchMiddleware()],
> )
> ```

### Shell tool（Shell 工具） {#shell-tool}

为智能体提供一个可执行命令的持久 Shell 会话。此中间件适用于：

- 需要执行系统命令的智能体。
- 开发与部署自动化。
- 测试与验证流程。
- 文件系统操作与脚本执行。

> **警告**
>
> **安全注意事项：**选择与部署环境安全要求相符的执行策略：`HostExecutionPolicy`、`DockerExecutionPolicy` 或 `CodexSandboxExecutionPolicy`。

> **说明**
>
> **限制：**持久 Shell 会话目前不能与中断（人工介入）一起使用，未来可能增加支持。

**API 参考：** [`ShellToolMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import (
    ShellToolMiddleware,
    HostExecutionPolicy,
)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool],
    middleware=[
        ShellToolMiddleware(
            workspace_root="/workspace",
            execution_policy=HostExecutionPolicy(),
        ),
    ],
)
```

> **配置选项**
>
> **`workspace_root`** `str | Path | None`
>
> Shell 会话的基准目录。省略时，智能体启动后会创建临时目录，结束时删除。
>
> **`startup_commands`** `tuple[str, ...] | list[str] | str | None`
>
> 可选，会话启动后按顺序运行的命令。
>
> **`shutdown_commands`** `tuple[str, ...] | list[str] | str | None`
>
> 可选，会话关闭前执行的命令。
>
> **`execution_policy`** `BaseExecutionPolicy | None`
>
> 控制超时、输出上限和资源配置的执行策略。可选项：
>
> - `HostExecutionPolicy`：允许完整访问主机（默认）。最适合智能体已在容器或虚拟机内运行的可信环境。
> - `DockerExecutionPolicy`：每次运行智能体都启动独立的 Docker 容器，提供更强的隔离。
> - `CodexSandboxExecutionPolicy`：复用 Codex CLI 沙箱，增加系统调用和文件系统限制。
>
> **`redaction_rules`** `tuple[RedactionRule, ...] | list[RedactionRule] | None`
>
> 可选的脱敏规则，在命令输出返回给模型前对其脱敏。
>
> > **警告**
> >
> > 脱敏规则在执行后才生效。使用 `HostExecutionPolicy` 时，它们无法防止机密或敏感数据外泄。
>
> **`tool_description`** `str | None`
>
> 可选，用于覆盖已注册 Shell 工具的说明。
>
> **`shell_command`** `Sequence[str] | str | None`
>
> 可选，用于启动持久会话的 Shell 可执行文件（字符串）或参数序列。默认为 `/bin/bash`。
>
> **`env`** `Mapping[str, Any] | None`
>
> 可选，传给 Shell 会话的环境变量。执行命令前会把值转换为字符串。

> **完整示例**
>
> 中间件提供一个持久的 Shell 会话，供智能体按顺序执行命令。
>
> **执行策略：**
>
> - `HostExecutionPolicy`（默认）：原生执行，可完整访问主机。
> - `DockerExecutionPolicy`：在隔离的 Docker 容器内执行。
> - `CodexSandboxExecutionPolicy`：使用 Codex CLI 在沙箱中执行。
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import (
>     ShellToolMiddleware,
>     HostExecutionPolicy,
>     DockerExecutionPolicy,
>     RedactionRule,
> )
>
>
> # Basic shell tool with host execution
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[search_tool],
>     middleware=[
>         ShellToolMiddleware(
>             workspace_root="/workspace",
>             execution_policy=HostExecutionPolicy(),
>         ),
>     ],
> )
>
> # Docker isolation with startup commands
> agent_docker = create_agent(
>     model="gpt-6.1-sol",
>     tools=[],
>     middleware=[
>         ShellToolMiddleware(
>             workspace_root="/workspace",
>             startup_commands=["pip install requests", "export PYTHONPATH=/workspace"],
>             execution_policy=DockerExecutionPolicy(
>                 image="python:3.11-slim",
>                 command_timeout=60.0,
>             ),
>         ),
>     ],
> )
>
> # With output redaction (applied post execution)
> agent_redacted = create_agent(
>     model="gpt-6.1-sol",
>     tools=[],
>     middleware=[
>         ShellToolMiddleware(
>             workspace_root="/workspace",
>             redaction_rules=[
>                 RedactionRule(pii_type="api_key", detector=r"sk-[a-zA-Z0-9]{32}"),
>             ],
>         ),
>     ],
> )
> ```

### Filesystem middleware（文件系统中间件） {#filesystem-middleware}

Context engineering（上下文工程）是构建有效智能体的一项主要挑战。使用结果长度不固定的工具时，情况尤其棘手。例如 `web_search` 或 RAG 返回的长结果可能很快填满上下文窗口。

[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview) 的 `FilesystemMiddleware` 提供四种工具，可操作短期记忆和长期记忆：

- `ls`：列出文件系统中的文件。
- `read_file`：读取整个文件或指定的行数。
- `write_file`：在文件系统中写入新文件。
- `edit_file`：编辑文件系统中的现有文件。

```python
from langchain.agents import create_agent
from deepagents.middleware.filesystem import FilesystemMiddleware

# FilesystemMiddleware is included by default in create_deep_agent
# You can customize it if building a custom agent
agent = create_agent(
    model="claude-sonnet-4-6",
    middleware=[
        FilesystemMiddleware(
            backend=None,  # Optional: custom backend (defaults to StateBackend)
            system_prompt="Write to the filesystem when...",  # Optional custom addition to the system prompt
            custom_tool_descriptions={
                "ls": "Use the ls tool when...",
                "read_file": "Use the read_file tool to..."
            },  # Optional: Custom descriptions for filesystem tools
            tools=["read_file", "ls", "glob", "grep"],  # Optional: Allowlist restricting which filesystem tools are exposed
        ),
    ],
)
```

#### Short-term vs. long-term filesystem（短期与长期文件系统） {#short-term-vs-long-term-filesystem}

默认情况下，这些工具写入图状态内的本地“文件系统”。若想跨线程持久保存，请配置 `CompositeBackend`，将特定路径（例如 `/memories/`）路由到 `StoreBackend`。

```python
from langchain.agents import create_agent
from deepagents.middleware import FilesystemMiddleware
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()

agent = create_agent(
    model="claude-sonnet-4-6",
    store=store,
    middleware=[
        FilesystemMiddleware(
            backend=CompositeBackend(
                default=StateBackend(),
                routes={"/memories/": StoreBackend(
                    namespace=lambda rt: (rt.server_info.user.identity,),
                )}
            ),
            custom_tool_descriptions={
                "ls": "Use the ls tool when...",
                "read_file": "Use the read_file tool to..."
            }  # Optional: Custom descriptions for filesystem tools
        ),
    ],
)
```

在 `CompositeBackend` 中为 `/memories/` 配置 `StoreBackend` 后，所有以 **/memories/** 开头的文件都会写入对应用户的命名空间，可跨线程读取。无该前缀的文件则留在临时状态存储中。

> [!NOTE]
> 上例的 `rt.server_info.user.identity` 由 Agent Server 提供，部署到该平台时可省略示例中的 `store=store`，使用平台预配的存储。本地独立运行时，单用户测试可将命名空间改为 `lambda _: ("local-dev",)`；多人应用应从可信上下文取得用户或租户标识。`InMemoryStore` 不会在进程重启后保留数据。

### Subagent（子智能体） {#subagent}

将任务交给子智能体可隔离上下文，让主智能体（监督者）的上下文窗口保持精简，同时对任务展开深入处理。

[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview) 的子智能体中间件可通过 `task` 工具提供子智能体。

<details open>
<summary>Google</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[
                {
                    "name": "weather",
                    "description": "This subagent can get weather in cities.",
                    "system_prompt": (
                        "Use the get_weather tool to get the weather in a city."
                    ),
                    "tools": [get_weather],
                    "model": "gpt-6.1-sol",
                    "middleware": [],
                }
            ],
        )
    ],
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


agent = create_agent(
    model="openai:gpt-6.1-sol",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[
                {
                    "name": "weather",
                    "description": "This subagent can get weather in cities.",
                    "system_prompt": (
                        "Use the get_weather tool to get the weather in a city."
                    ),
                    "tools": [get_weather],
                    "model": "gpt-6.1-sol",
                    "middleware": [],
                }
            ],
        )
    ],
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


agent = create_agent(
    model="anthropic:claude-sonnet-5",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[
                {
                    "name": "weather",
                    "description": "This subagent can get weather in cities.",
                    "system_prompt": (
                        "Use the get_weather tool to get the weather in a city."
                    ),
                    "tools": [get_weather],
                    "model": "gpt-6.1-sol",
                    "middleware": [],
                }
            ],
        )
    ],
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[
                {
                    "name": "weather",
                    "description": "This subagent can get weather in cities.",
                    "system_prompt": (
                        "Use the get_weather tool to get the weather in a city."
                    ),
                    "tools": [get_weather],
                    "model": "gpt-6.1-sol",
                    "middleware": [],
                }
            ],
        )
    ],
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[
                {
                    "name": "weather",
                    "description": "This subagent can get weather in cities.",
                    "system_prompt": (
                        "Use the get_weather tool to get the weather in a city."
                    ),
                    "tools": [get_weather],
                    "model": "gpt-6.1-sol",
                    "middleware": [],
                }
            ],
        )
    ],
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[
                {
                    "name": "weather",
                    "description": "This subagent can get weather in cities.",
                    "system_prompt": (
                        "Use the get_weather tool to get the weather in a city."
                    ),
                    "tools": [get_weather],
                    "model": "gpt-6.1-sol",
                    "middleware": [],
                }
            ],
        )
    ],
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def get_weather(city: str) -> str:
    """Get the weather in a city."""
    return f"The weather in {city} is sunny."


agent = create_agent(
    model="ollama:north-mini-code-1.0",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[
                {
                    "name": "weather",
                    "description": "This subagent can get weather in cities.",
                    "system_prompt": (
                        "Use the get_weather tool to get the weather in a city."
                    ),
                    "tools": [get_weather],
                    "model": "gpt-6.1-sol",
                    "middleware": [],
                }
            ],
        )
    ],
)
```

</details>

声明式子智能体需要 **name（名称）**、**description（说明）**、**model（模型）** 和 **tools（工具）**。还可以设置 **system prompt（系统提示词）** 及其他 **middleware（中间件）**。例如，要为子智能体增加一个与主智能体共享的状态键，就可以这样配置。

对于更复杂的场景，也可以把自己预先构建好的 LangGraph 图用作子智能体。

<details open>
<summary>Google</summary>

```python
from deepagents import CompiledSubAgent
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.messages import AIMessage
from langgraph.graph import END, START, MessagesState, StateGraph


# Create a custom LangGraph graph
def create_weather_graph():
    workflow = StateGraph(MessagesState)

    def respond(_state: MessagesState):
        return {"messages": [AIMessage(content="The weather is sunny.")]}

    workflow.add_node("respond", respond)
    workflow.add_edge(START, "respond")
    workflow.add_edge("respond", END)
    return workflow.compile()


weather_graph = create_weather_graph()

# Wrap it in a CompiledSubAgent
weather_subagent = CompiledSubAgent(
    name="weather",
    description="This subagent can get weather in cities.",
    runnable=weather_graph,
)

agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[weather_subagent],
        )
    ],
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from deepagents import CompiledSubAgent
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.messages import AIMessage
from langgraph.graph import END, START, MessagesState, StateGraph


# Create a custom LangGraph graph
def create_weather_graph():
    workflow = StateGraph(MessagesState)

    def respond(_state: MessagesState):
        return {"messages": [AIMessage(content="The weather is sunny.")]}

    workflow.add_node("respond", respond)
    workflow.add_edge(START, "respond")
    workflow.add_edge("respond", END)
    return workflow.compile()


weather_graph = create_weather_graph()

# Wrap it in a CompiledSubAgent
weather_subagent = CompiledSubAgent(
    name="weather",
    description="This subagent can get weather in cities.",
    runnable=weather_graph,
)

agent = create_agent(
    model="openai:gpt-6.1-sol",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[weather_subagent],
        )
    ],
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from deepagents import CompiledSubAgent
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.messages import AIMessage
from langgraph.graph import END, START, MessagesState, StateGraph


# Create a custom LangGraph graph
def create_weather_graph():
    workflow = StateGraph(MessagesState)

    def respond(_state: MessagesState):
        return {"messages": [AIMessage(content="The weather is sunny.")]}

    workflow.add_node("respond", respond)
    workflow.add_edge(START, "respond")
    workflow.add_edge("respond", END)
    return workflow.compile()


weather_graph = create_weather_graph()

# Wrap it in a CompiledSubAgent
weather_subagent = CompiledSubAgent(
    name="weather",
    description="This subagent can get weather in cities.",
    runnable=weather_graph,
)

agent = create_agent(
    model="anthropic:claude-sonnet-5",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[weather_subagent],
        )
    ],
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from deepagents import CompiledSubAgent
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.messages import AIMessage
from langgraph.graph import END, START, MessagesState, StateGraph


# Create a custom LangGraph graph
def create_weather_graph():
    workflow = StateGraph(MessagesState)

    def respond(_state: MessagesState):
        return {"messages": [AIMessage(content="The weather is sunny.")]}

    workflow.add_node("respond", respond)
    workflow.add_edge(START, "respond")
    workflow.add_edge("respond", END)
    return workflow.compile()


weather_graph = create_weather_graph()

# Wrap it in a CompiledSubAgent
weather_subagent = CompiledSubAgent(
    name="weather",
    description="This subagent can get weather in cities.",
    runnable=weather_graph,
)

agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[weather_subagent],
        )
    ],
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from deepagents import CompiledSubAgent
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.messages import AIMessage
from langgraph.graph import END, START, MessagesState, StateGraph


# Create a custom LangGraph graph
def create_weather_graph():
    workflow = StateGraph(MessagesState)

    def respond(_state: MessagesState):
        return {"messages": [AIMessage(content="The weather is sunny.")]}

    workflow.add_node("respond", respond)
    workflow.add_edge(START, "respond")
    workflow.add_edge("respond", END)
    return workflow.compile()


weather_graph = create_weather_graph()

# Wrap it in a CompiledSubAgent
weather_subagent = CompiledSubAgent(
    name="weather",
    description="This subagent can get weather in cities.",
    runnable=weather_graph,
)

agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[weather_subagent],
        )
    ],
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from deepagents import CompiledSubAgent
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.messages import AIMessage
from langgraph.graph import END, START, MessagesState, StateGraph


# Create a custom LangGraph graph
def create_weather_graph():
    workflow = StateGraph(MessagesState)

    def respond(_state: MessagesState):
        return {"messages": [AIMessage(content="The weather is sunny.")]}

    workflow.add_node("respond", respond)
    workflow.add_edge(START, "respond")
    workflow.add_edge("respond", END)
    return workflow.compile()


weather_graph = create_weather_graph()

# Wrap it in a CompiledSubAgent
weather_subagent = CompiledSubAgent(
    name="weather",
    description="This subagent can get weather in cities.",
    runnable=weather_graph,
)

agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[weather_subagent],
        )
    ],
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from deepagents import CompiledSubAgent
from deepagents.backends import StateBackend
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.messages import AIMessage
from langgraph.graph import END, START, MessagesState, StateGraph


# Create a custom LangGraph graph
def create_weather_graph():
    workflow = StateGraph(MessagesState)

    def respond(_state: MessagesState):
        return {"messages": [AIMessage(content="The weather is sunny.")]}

    workflow.add_node("respond", respond)
    workflow.add_edge(START, "respond")
    workflow.add_edge("respond", END)
    return workflow.compile()


weather_graph = create_weather_graph()

# Wrap it in a CompiledSubAgent
weather_subagent = CompiledSubAgent(
    name="weather",
    description="This subagent can get weather in cities.",
    runnable=weather_graph,
)

agent = create_agent(
    model="ollama:north-mini-code-1.0",
    middleware=[
        SubAgentMiddleware(
            backend=StateBackend(),
            subagents=[weather_subagent],
        )
    ],
)
```

</details>

`SubAgentMiddleware` 只暴露你提供的子智能体。请在各子智能体的规格中配置其模型和工具。要包含默认的 `general-purpose` 子智能体和 Deep Agents 的默认中间件组合，请使用 `create_deep_agent`。

### Rubric grading（按评分标准评估） {#rubric-grading}

> **说明**
>
> `RubricMiddleware` 需要 `deepagents>=0.6.5`。

有些任务对“完成”有明确标准，但智能体第一次尝试时不一定能达到。`RubricMiddleware` 可将这些标准声明为评分规则，让智能体自行评估并反复改进，直至满足规则或达到迭代次数上限。

**API 参考：** [`RubricMiddleware`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricMiddleware)

<details open>
<summary>Google</summary>

```python
from deepagents import RubricMiddleware, create_deep_agent
from langgraph.checkpoint.memory import InMemorySaver

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[
        RubricMiddleware(
            model="anthropic:claude-haiku-4-5",
            max_iterations=3,
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from deepagents import RubricMiddleware, create_deep_agent
from langgraph.checkpoint.memory import InMemorySaver

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    middleware=[
        RubricMiddleware(
            model="anthropic:claude-haiku-4-5",
            max_iterations=3,
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from deepagents import RubricMiddleware, create_deep_agent
from langgraph.checkpoint.memory import InMemorySaver

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    middleware=[
        RubricMiddleware(
            model="anthropic:claude-haiku-4-5",
            max_iterations=3,
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from deepagents import RubricMiddleware, create_deep_agent
from langgraph.checkpoint.memory import InMemorySaver

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    middleware=[
        RubricMiddleware(
            model="anthropic:claude-haiku-4-5",
            max_iterations=3,
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from deepagents import RubricMiddleware, create_deep_agent
from langgraph.checkpoint.memory import InMemorySaver

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    middleware=[
        RubricMiddleware(
            model="anthropic:claude-haiku-4-5",
            max_iterations=3,
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from deepagents import RubricMiddleware, create_deep_agent
from langgraph.checkpoint.memory import InMemorySaver

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    middleware=[
        RubricMiddleware(
            model="anthropic:claude-haiku-4-5",
            max_iterations=3,
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from deepagents import RubricMiddleware, create_deep_agent
from langgraph.checkpoint.memory import InMemorySaver

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    middleware=[
        RubricMiddleware(
            model="anthropic:claude-haiku-4-5",
            max_iterations=3,
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

</details>

完整配置选项、流式事件及代码生成示例见 [Grading rubrics（评分规则）](https://docs.langchain.com/oss/python/deepagents/rubric)。

### File search（文件搜索） {#file-search}

为文件系统提供 Glob 和 Grep 搜索工具。此中间件适用于：

- 探索和分析代码。
- 根据文件名模式查找文件。
- 使用正则表达式搜索代码内容。
- 在大型代码库里查找所需文件。

**API 参考：** [`FilesystemFileSearchMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/file_search/FilesystemFileSearchMiddleware)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import FilesystemFileSearchMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    middleware=[
        FilesystemFileSearchMiddleware(
            root_path="/workspace",
            use_ripgrep=True,
        ),
    ],
)
```

> **配置选项**
>
> **`root_path`** `str` *必填*
>
> 要搜索的根目录。所有文件操作都相对于此路径。
>
> **`use_ripgrep`** `bool` (默认值： True)
>
> 是否使用 ripgrep 搜索。没有 ripgrep 时回退到 Python 正则表达式。
>
> **`max_file_size_mb`** `int` (默认值： 10)
>
> 要搜索的最大文件大小，单位为 MB。超过大小上限的文件将跳过。

> **完整示例**
>
> 此中间件会给智能体添加两种搜索工具：
>
> **Glob 工具**：快速匹配文件路径模式。
>
> - 支持 `**/*.py`、`src/**/*.ts` 等模式。
> - 返回匹配的文件路径，按修改时间排序。
>
> **Grep 工具**：使用正则表达式搜索内容。
>
> - 支持完整的正则表达式语法。
> - 可用 `include` 参数按路径模式筛选文件。
> - 提供三种输出模式：`files_with_matches`、`content` 和 `count`。
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import FilesystemFileSearchMiddleware
> from langchain.messages import HumanMessage
>
>
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[],
>     middleware=[
>         FilesystemFileSearchMiddleware(
>             root_path="/workspace",
>             use_ripgrep=True,
>             max_file_size_mb=10,
>         ),
>     ],
> )
>
> # Agent can now use glob_search and grep_search tools
> result = agent.invoke({
>     "messages": [HumanMessage("Find all Python files containing 'async def'")]
> })
>
> # The agent will use:
> # 1. glob_search(pattern="**/*.py") to find Python files
> # 2. grep_search(pattern="async def", include="*.py") to find async functions
> ```

### Context editing（上下文编辑） {#context-editing}

达到词元上限时，清除较早的工具输出并保留近期结果，以管理对话上下文。这样，即使长时间对话中发生很多次工具调用，上下文窗口也不会迅速膨胀。这适用于：

- 有大量工具调用、会超过词元上限的长对话。
- 删除不再相关的旧工具输出，降低词元成本。
- 仅在上下文中保留最近 N 个工具结果。

**API 参考：** [`ContextEditingMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware), [`ClearToolUsesEdit`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ClearToolUsesEdit)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ContextEditingMiddleware, ClearToolUsesEdit

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    middleware=[
        ContextEditingMiddleware(
            edits=[
                ClearToolUsesEdit(
                    trigger=100000,
                    keep=3,
                ),
            ],
        ),
    ],
)
```

> **配置选项**
>
> **`edits`** `list[ContextEdit]` (默认值： \[ClearToolUsesEdit()])
>
> 要应用的 [`ContextEdit`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEdit) 策略列表。
>
> **`token_count_method`** `string` (默认值： approximate)
>
> 词元计数方法。可选 `'approximate'` 或 `'model'`。
>
> **[`ClearToolUsesEdit`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ClearToolUsesEdit) 的选项：**
>
> **`trigger`** `number` (默认值： 100000)
>
> 触发编辑的词元数。对话超过此数量时，会清除旧的工具输出。
>
> **`clear_at_least`** `number` (默认值： 0)
>
> 执行编辑时至少要释放的词元数。设为 0 时仅清除必要的部分。
>
> **`keep`** `number` (默认值： 3)
>
> 必须保留的近期工具结果数。这些结果不会被清除。
>
> **`clear_tool_inputs`** `boolean` (默认值： False)
>
> 是否清除 AI 消息中原始工具调用的参数。为 `True` 时，工具调用参数会替换为空对象。
>
> **`exclude_tools`** `list[string]` (默认值： ())
>
> 不参与清除的工具名称列表。这些工具的输出不会被清除。
>
> **`placeholder`** `string` (默认值： \[cleared])
>
> 清除工具输出后插入的占位文本，用于替换原有的工具消息内容。

> **完整示例**
>
> 达到词元上限时，此中间件应用上下文编辑策略。最常用的是 `ClearToolUsesEdit`，它会清除旧的工具结果并保留近期结果。
>
> **工作原理：**
>
> 1. 监控对话中的词元计数。
> 2. 达到阈值时，清除旧的工具输出。
> 3. 保留最近 N 个工具结果。
> 4. 可选择保留工具调用参数，作为上下文。
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import ContextEditingMiddleware, ClearToolUsesEdit
>
>
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[search_tool, your_calculator_tool, database_tool],
>     middleware=[
>         ContextEditingMiddleware(
>             edits=[
>                 ClearToolUsesEdit(
>                     trigger=2000,
>                     keep=3,
>                     clear_tool_inputs=False,
>                     exclude_tools=[],
>                     placeholder="[cleared]",
>                 ),
>             ],
>         ),
>     ],
> )
> ```

### LLM tool emulator（LLM 工具模拟器） {#llm-tool-emulator}

用 LLM 模拟工具执行，以模型生成的响应替代真实工具调用，供测试使用。这适用于：

- 在不执行真实工具的情况下测试智能体行为。
- 在外部工具不可用或费用较高时开发智能体。
- 在实现真实工具前，先构建智能体工作流原型。

**API 参考：** [`LLMToolEmulator`](https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator/LLMToolEmulator)

```python
from langchain.agents import create_agent
from langchain.agents.middleware import LLMToolEmulator

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[get_weather, search_database, send_email],
    middleware=[
        LLMToolEmulator(),  # Emulate all tools
    ],
)
```

> **配置选项**
>
> **`tools`** `list[str | BaseTool]`
>
> 要模拟的工具名称（`str`）或 `BaseTool` 实例列表。为 `None`（默认）时模拟所有工具；传空列表 `[]` 时不模拟任何工具；传入名称或实例列表时仅模拟这些工具。
>
> **`model`** `string | BaseChatModel`
>
> 用于生成模拟工具响应的模型。可以是模型标识字符串（如 `'google_genai:gemini-4-hydrogen'`）或 `BaseChatModel` 实例。未指定时使用智能体的模型。详情见 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)。

> **完整示例**
>
> 中间件不会执行真实工具，而是用 LLM 生成合理的工具调用响应。
>
> ```python
> from langchain.agents import create_agent
> from langchain.agents.middleware import LLMToolEmulator
> from langchain.tools import tool
>
>
> @tool
> def get_weather(location: str) -> str:
>     """Get the current weather for a location."""
>     return f"Weather in {location}"
>
> @tool
> def send_email(to: str, subject: str, body: str) -> str:
>     """Send an email."""
>     return "Email sent"
>
>
> # Emulate all tools (default behavior)
> agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[get_weather, send_email],
>     middleware=[LLMToolEmulator()],
> )
>
> # Emulate specific tools only
> agent2 = create_agent(
>     model="gpt-6.1-sol",
>     tools=[get_weather, send_email],
>     middleware=[LLMToolEmulator(tools=["get_weather"])],
> )
>
> # Use custom model for emulation
> agent4 = create_agent(
>     model="gpt-6.1-sol",
>     tools=[get_weather, send_email],
>     middleware=[LLMToolEmulator(model="claude-sonnet-4-6")],
> )
> ```

## Provider-specific middleware（特定提供商的中间件） {#provider-specific-middleware}

以下中间件针对特定 LLM 提供商优化。完整说明和示例见各提供商的文档。

- [Anthropic](https://docs.langchain.com/oss/python/integrations/middleware/anthropic)：用于 Claude 模型的提示词缓存、Bash 工具、文本编辑器、记忆和文件搜索中间件。
- [AWS](https://docs.langchain.com/oss/python/integrations/middleware/aws)：用于 Amazon Bedrock 模型的提示词缓存中间件。

- [OpenAI](https://docs.langchain.com/oss/python/integrations/middleware/openai)：用于 OpenAI 模型的内容审核中间件。

---

通过 MCP（Model Context Protocol，模型上下文协议），可以将[这些文档接入](https://docs.langchain.com/use-these-docs)你选用的智能体，从而实时获得基于文档的回答。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/middleware/built-in.mdx)，或[向上游提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
