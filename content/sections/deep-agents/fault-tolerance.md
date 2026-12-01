---
title: "Fault tolerance"
titleZh: "容错"
source: "https://docs.langchain.com/oss/python/deepagents/fault-tolerance"
descriptionZh: "通过限流、重试、回退和错误处理增强深度智能体的韧性。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 容错

> 通过限流、重试、回退和错误处理增强深度智能体的韧性。

容错中间件可让深度智能体在发生故障时继续运行。不同的错误需要不同的处理方式：网络超时或触及速率限制等暂时性故障应自动重试，工具输出异常或解析失败等可由 LLM 恢复的错误应反馈给模型，需要人工输入的错误则应暂停智能体。

## 错误处理策略 {#error-handling-strategies}

按错误类型选择处理方式：

| 错误类型 | 谁来解决 | 策略 | 中间件或功能 |
| - | - | - | - |
| 暂时性错误（网络问题、速率限制） | 系统（自动） | 按指数退避重试 | [ModelRetryMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware)、[ToolRetryMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware) |
| LLM 可恢复的错误（工具故障、解析问题） | LLM | 转为表示错误的 `ToolMessage`，让模型调整 | [ToolErrorMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware) |
| 模型拒绝 | 系统或开发者 | 回退到其他模型，再捕获错误 | [ModelFallbackMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware)、[ModelRefusalMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware) |
| 用户可修复的错误（信息缺失、指令不清） | 用户 | 使用 `interrupt()` 暂停 | [人在回路](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md) |
| 提供商服务中断 | 系统（自动） | 回退到备用模型 | [ModelFallbackMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware) |
| 调用次数过多（循环失控） | 系统（自动） | 限制每次运行的模型与工具调用次数 | [ModelCallLimitMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware)、[ToolCallLimitMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware) |
| 意外错误 | 开发者 | 让错误向上传播 | 不用中间件，让异常继续抛出 |

下面用代码示例介绍各种策略。

> [tab] 暂时性错误
>
> 添加重试中间件，遇到网络问题或触及速率限制时自动重试。模型与工具调用各有独立的重试中间件，均采用指数退避：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.agents import create_agent
> from langchain.agents.middleware import ModelRetryMiddleware, ToolRetryMiddleware
>
> agent = create_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[search_tool, fetch_url_tool],
>     middleware=[
>         ModelRetryMiddleware(max_retries=3, backoff_factor=2.0, initial_delay=1.0),
>         ToolRetryMiddleware(
>             max_retries=2,
>             tools=["search", "fetch_url"],
>             retry_on=(TimeoutError, ConnectionError),
>         ),
>     ],
> )
> ```

> [tab] LLM 可恢复的错误
>
> 用 [ToolErrorMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware) 捕获工具异常并转为表示错误的 `ToolMessage`，让 LLM 了解失败原因，并再次尝试：
>
> > [!NOTE]
> >
> > `ToolErrorMiddleware` 要求 `langchain>=1.3.14`。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.agents import create_agent
> from langchain.agents.middleware import ToolErrorMiddleware
>
>
> def on_error(exc: Exception, request: ToolCallRequest) -> str | None:
>     if isinstance(exc, ValueError):
>         return f"Tool `{request.tool_call['name']}` failed: {type(exc).__name__}. Fix the input and retry."
>     # propagate everything else
>
>
> agent = create_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[search_tool],
>     middleware=[ToolErrorMiddleware(on_error)],
> )
> ```

> [tab] 用户可修复的错误
>
> 需要账号 ID、订单号或补充说明时，暂停并向用户收集信息。使用 `interrupt_on` 可在特定工具调用前暂停智能体：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[send_email_tool, delete_record_tool],
>     interrupt_on={
>         "send_email": True,
>         "delete_record": True,
>     },
> )
> ```
>
> 完整用法见[人在回路](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)。

> [tab] 提供商服务中断
>
> 如果首选模型提供商的服务完全中断，用 [ModelFallbackMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware) 切换到备用模型：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.agents import create_agent
> from langchain.agents.middleware import ModelFallbackMiddleware
>
> agent = create_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[search_tool],
>     middleware=[
>         ModelFallbackMiddleware("gpt-6.1-sol"),
>     ],
> )
> ```

> [tab] 调用次数过多
>
> 如果不设上限，智能体可能反复调用同一个工具，或发起数百次模型调用，在几分钟内耗完 LLM API 预算。为每次运行设置模型调用次数和工具执行次数上限：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.agents import create_agent
> from langchain.agents.middleware import ModelCallLimitMiddleware, ToolCallLimitMiddleware
>
> agent = create_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[search_tool],
>     middleware=[
>         ModelCallLimitMiddleware(run_limit=50),
>         ToolCallLimitMiddleware(run_limit=200),
>     ],
> )
> ```

> [tab] 意外错误
>
> 让意外错误传播，以便调试。不要捕获自己无法处理的错误。[ToolErrorMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware) 只处理你明确返回内容的异常，其他异常会原样传播：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> def on_error(exc: Exception, request: ToolCallRequest) -> str | None:
>     if isinstance(exc, (ValueError, KeyError)):
>         # Surface known, recoverable errors to the model
>         return f"Tool `{request.tool_call['name']}` failed: {type(exc).__name__}."
>     # Everything else (unexpected errors) propagates and halts the run
> ```

## 限流 {#rate-limiting}

可以用两种互补的方式限制资源用量：控制发往模型提供商的请求速率，以及限制每次运行的调用总数。

### 提供商限流 {#provider-rate-limiting}

聊天模型提供商限制给定时间内的调用次数。要控制发出请求的速率，请用 `rate_limiter` 初始化模型：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.rate_limiters import InMemoryRateLimiter
from langchain.chat_models import init_chat_model

rate_limiter = InMemoryRateLimiter(
    requests_per_second=0.1,  # 1 request every 10s
    check_every_n_seconds=0.1,  # Check every 100ms whether allowed to make a request
    max_bucket_size=10,  # Controls the maximum burst size
)

model = init_chat_model(
    model="google_genai:gemini-4-hydrogen",
    rate_limiter=rate_limiter,  # [!code highlight]
)

agent = create_deep_agent(model=model, tools=[search_tool])
```

完整配置见[限流](https://docs.langchain.com/oss/python/langchain/models.md#rate-limiting)。

### 调用次数限制 {#call-limits}

如果不设上限，智能体可能反复调用同一个工具，或发起数百次模型调用，在几分钟内耗完 LLM API 预算。为每次运行设置模型调用次数和工具执行次数上限：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import ModelCallLimitMiddleware, ToolCallLimitMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[
        ModelCallLimitMiddleware(run_limit=50),
        ToolCallLimitMiddleware(run_limit=200),
    ],
)
```

使用 `run_limit` 限制一次调用内的请求次数，该上限每轮重置。使用 `thread_limit` 限制整个会话中的请求次数，这需要检查点保存器。完整配置见 [ModelCallLimitMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware) 和 [ToolCallLimitMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware)。

## 重试 {#retries}

网络超时或触及速率限制等暂时性故障应自动重试。模型与工具调用各有独立的重试中间件，均采用指数退避：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import ModelRetryMiddleware, ToolRetryMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[
        # Retry model calls on rate limits, timeouts, and 5xx errors
        ModelRetryMiddleware(max_retries=3, backoff_factor=2.0, initial_delay=1.0),
        # Retry specific tools that hit external APIs (not all tools)
        ToolRetryMiddleware(
            max_retries=2,
            tools=["search", "fetch_url"],
            retry_on=(TimeoutError, ConnectionError),
        ),
    ],
)
```

只对指定工具使用 [ToolRetryMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware)，不要重试所有工具。重试对文件系统的 `read_file` 失败可能没有帮助，却可能解决网页搜索超时。完整配置见 [ModelRetryMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware)。

> [!NOTE]
>
> 主要集成包会抛出标准异常类型，例如 [ModelAuthenticationError](https://reference.langchain.com/python/langchain-core/exceptions/ModelAuthenticationError)、[ModelRateLimitError](https://reference.langchain.com/python/langchain-core/exceptions/ModelRateLimitError) 和 [ModelTimeoutError](https://reference.langchain.com/python/langchain-core/exceptions/ModelTimeoutError)。这些类型带有 `is_retryable` 标志，重试中间件默认遵循该标志。完整列表见[模型异常](https://docs.langchain.com/oss/python/langchain/models.md#model-exceptions)。

## 回退 {#fallbacks}

如果首选模型提供商的服务完全中断，回退中间件会切换到备用模型：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import ModelFallbackMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[
        # If the primary model is fully down, fall back to an alternative
        ModelFallbackMiddleware("gpt-6.1-sol"),
    ],
)
```

完整配置见 [ModelFallbackMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware)。

### 模型拒绝 {#model-refusals}

提供商可能拒绝某项请求，例如出于安全政策，却仍返回表示请求成功的响应。模型拒绝时，Deep Agents 会抛出 [`ModelRefusalError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError)，避免将这次运行视作成功。[`ModelRefusalMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware) 在你传入的中间件之后运行，因此你传入的 [`ModelFallbackMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware) 会先用下一个模型重试被拒绝的请求，直至没有可用的备用模型，才抛出异常。备用模型可以来自相同或不同的提供商，也仍然可能拒绝同一请求。

模型层的 `with_fallbacks` 无法捕获拒绝，因为中间件会在模型调用返回后才能识别拒绝。请改用 [`ModelFallbackMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware)。

如果所有模型都拒绝了请求，请在调用智能体处捕获 `ModelRefusalError`。被拒绝的回复不会保存在线程中，因此可以告知用户并继续对话。更多选项见[处理拒绝](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#handle-a-refusal)。若要了解子智能体的拒绝如何传递给父智能体，请参阅[模型拒绝](https://docs.langchain.com/oss/python/deepagents/subagents.md#model-refusals)。

> [!NOTE]
>
> 默认在模型拒绝时抛出异常的行为要求 `deepagents>=0.7.33`。

## 错误处理 {#error-handling}

工具在执行过程中抛出异常时，默认会终止智能体运行。可以用 [ToolErrorMiddleware](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware) 捕获指定异常，将其转换为表示错误的 ToolMessage，让模型看到错误并尝试恢复，从而避免整次运行失败。

> [!NOTE]
>
> `ToolErrorMiddleware` 要求 `langchain>=1.3.14`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import ToolErrorMiddleware


def on_error(exc: Exception, request: ToolCallRequest) -> str | None:
    if isinstance(exc, ValueError):
        return f"`{request.tool_call['name']}` failed with {type(exc).__name__}."
    # propagate everything else


agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[ToolErrorMiddleware(on_error)],
)
```

完整的配置选项与用法，包括异步处理函数以及与重试中间件组合使用，见[内置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#tool-error)。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/fault-tolerance.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
