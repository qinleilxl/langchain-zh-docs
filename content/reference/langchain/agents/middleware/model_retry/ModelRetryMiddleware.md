---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware"
title: "ModelRetryMiddleware"
qualifiedName: "langchain.agents.middleware.model_retry.ModelRetryMiddleware"
descriptionZh: "模型调用失败时自动重试，并允许配置退避策略的中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_retry.py#L33"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

模型调用失败时自动重试，并允许配置退避策略的中间件。

可针对指定异常重试，并支持指数退避。

## 签名 {#signature}

```python
ModelRetryMiddleware(
    *,
    max_retries: int = 2,
    retry_on: RetryOn = default_retry_on,
    on_failure: OnFailure = 'continue',
    backoff_factor: float = 2.0,
    initial_delay: float = 1.0,
    max_delay: float = 60.0,
    jitter: bool = True,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="max_retries"></span>`max_retries` | `int` | 否 | 初次调用失败后最多可重试的次数，必须 `>= 0`。默认值：`2`。 |
| <span id="retry_on"></span>`retry_on` | `RetryOn` | 否 | 指定要重试的异常类型元组，或传入一个可调用对象，由它在接收异常后返回是否重试（`True` 表示重试）。默认重试可恢复的模型错误和尚未分类的异常。不匹配的异常会立即向外传播，不由 `on_failure` 处理。默认值：`default_retry_on`。 |
| <span id="on_failure"></span>`on_failure` | `OnFailure` | 否 | 用尽重试次数后的行为：`'continue'` 返回包含错误详情的 `AIMessage`，让智能体继续运行；`'error'` 重新抛出异常，停止智能体运行；也可传入自定义可调用对象，由它接收异常并返回用作 `AIMessage` 内容的字符串。默认值：`'continue'`。 |
| <span id="backoff_factor"></span>`backoff_factor` | `float` | 否 | 指数退避的倍率。每次重试前等待 `initial_delay * (backoff_factor ** retry_number)` 秒。设置为 `0.0` 可使用固定等待时间。默认值：`2.0`。 |
| <span id="initial_delay"></span>`initial_delay` | `float` | 否 | 首次重试前的等待时间，单位为秒。默认值：`1.0`。 |
| <span id="max_delay"></span>`max_delay` | `float` | 否 | 两次尝试之间的最长等待时间，单位为秒，用于限制指数退避的增长。默认值：`60.0`。 |
| <span id="jitter"></span>`jitter` | `bool` | 否 | 是否对等待时间施加随机抖动（`±25%`），以免大量调用同时重试。默认值：`True`。 |

## 继承关系 {#extends}

- `AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    max_retries: int = 2,
    retry_on: RetryOn = default_retry_on,
    on_failure: OnFailure = 'continue',
    backoff_factor: float = 2.0,
    initial_delay: float = 1.0,
    max_delay: float = 60.0,
    jitter: bool = True,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `max_retries` | `int` |
| `retry_on` | `RetryOn` |
| `on_failure` | `OnFailure` |
| `backoff_factor` | `float` |
| `initial_delay` | `float` |
| `max_delay` | `float` |
| `jitter` | `bool` |

## 示例 {#examples}

<details>
<summary>基本用法：采用默认设置重试两次并使用指数退避</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelRetryMiddleware

agent = create_agent(model, tools=[search_tool], middleware=[ModelRetryMiddleware()])
```

</details>

<details>
<summary>只重试指定异常</summary>

```python
from anthropic import RateLimitError
from openai import APITimeoutError

retry = ModelRetryMiddleware(
    max_retries=4,
    retry_on=(APITimeoutError, RateLimitError),
    backoff_factor=1.5,
)
```

</details>

<details>
<summary>自定义异常筛选</summary>

可调用对象返回 `False` 时，异常会向上传给调用方，不交给 `on_failure` 处理。

```python
from anthropic import APIStatusError


def should_retry(exc: Exception) -> bool:
    # Retry 5xx; anything else propagates
    if isinstance(exc, APIStatusError):
        return 500 <= exc.status_code < 600
    return False


retry = ModelRetryMiddleware(
    max_retries=3,
    retry_on=should_retry,
)
```

</details>

<details>
<summary>自定义错误处理</summary>

```python
def format_error(exc: Exception) -> str:
    return "Model temporarily unavailable. Please try again later."


retry = ModelRetryMiddleware(
    max_retries=4,
    on_failure=format_error,
)
```

</details>

<details>
<summary>固定等待时间（不按指数增长）</summary>

```python
retry = ModelRetryMiddleware(
    max_retries=5,
    backoff_factor=0.0,  # No exponential growth
    initial_delay=2.0,  # Always wait 2 seconds
)
```

</details>

<details>
<summary>失败时抛出异常</summary>

```python
retry = ModelRetryMiddleware(
    max_retries=2,
    on_failure="error",  # Re-raise exception instead of returning message
)
```

</details>

## 异常 {#raises}

- `ValueError`：`max_retries < 0` 或等待时间为负数时抛出。

**说明：** 退避上限在加入抖动之前生效。校验器还会拒绝负数 `backoff_factor`。

## 属性 {#properties}

- <span id="member-max_retries-0"></span>[`max_retries`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/max_retries)：首次模型调用失败后允许的最大重试次数，默认 `2`。设为 `0` 表示只尝试首次调用。
- <span id="member-tools-1"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/tools)：由中间件向智能体注册的附加工具。模型重试中间件构造时将它初始化为空列表。
- <span id="member-retry_on-2"></span>[`retry_on`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/retry_on)：判断哪些异常可重试的条件，可以是异常类型元组或谓词。默认使用 `default_retry_on` 根据模型错误的可重试性和异常类型判断。
- <span id="member-on_failure-3"></span>[`on_failure`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/on_failure)：重试次数用尽后的处理策略。默认 `'continue'`，返回带错误详情的 `AIMessage`；`'error'` 重新抛出异常，也可传入自定义消息生成函数。
- <span id="member-backoff_factor-4"></span>[`backoff_factor`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/backoff_factor)：指数退避的倍率，默认 `2.0`。设置为 `0.0` 可固定使用初始等待时间，再应用上限和抖动。
- <span id="member-initial_delay-5"></span>[`initial_delay`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/initial_delay)：首次重试前的基础等待时间，单位为秒，默认 `1.0`。
- <span id="member-max_delay-6"></span>[`max_delay`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/max_delay)：对指数退避结果施加的上限，单位为秒，默认 `60.0`。启用随机抖动时，实际等待时间可能略高于该上限。
- <span id="member-jitter-7"></span>[`jitter`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/jitter)：是否为等待时间加入 ±25% 的随机抖动，默认启用。抖动在应用等待上限后计算。

## 方法 {#methods}

- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/wrap_model_call)：拦截模型调用，并在符合条件的调用失败时重试。
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/awrap_model_call)：拦截异步模型调用，并按重试策略处理调用失败。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/state_schema)
- <span id="inherited-AgentMiddleware-trace_policy-1"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/trace_policy)
- <span id="inherited-AgentMiddleware-transformers-2"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)
- <span id="inherited-AgentMiddleware-name-3"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)
- <span id="inherited-AgentMiddleware-before_model-2"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)
- <span id="inherited-AgentMiddleware-abefore_model-3"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)
- <span id="inherited-AgentMiddleware-after_model-4"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model)
- <span id="inherited-AgentMiddleware-aafter_model-5"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model)
- <span id="inherited-AgentMiddleware-after_agent-6"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)
- <span id="inherited-AgentMiddleware-aafter_agent-7"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)
- <span id="inherited-AgentMiddleware-wrap_tool_call-8"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)
- <span id="inherited-AgentMiddleware-awrap_tool_call-9"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)

## 相关指南 {#related-docs}

- [容错](https://docs.langchain.com/oss/python/deepagents/fault-tolerance)
- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
