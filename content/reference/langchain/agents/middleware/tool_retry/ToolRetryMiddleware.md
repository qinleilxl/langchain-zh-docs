---
source: https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware
title: ToolRetryMiddleware
kind: class
descriptionZh: 对符合条件的工具调用错误自动重试，支持指数退避、随机抖动和自定义失败处理。
qualifiedName: langchain.agents.middleware.tool_retry.ToolRetryMiddleware
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_retry.py#L32
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
ToolRetryMiddleware(
    *,
    max_retries: int = 2,
    tools: list[BaseTool | str] | None = None,
    retry_on: RetryOn = default_retry_on,
    on_failure: OnFailure = "continue",
    backoff_factor: float = 2.0,
    initial_delay: float = 1.0,
    max_delay: float = 60.0,
    jitter: bool = True,
)
```

## 参数 {#parameters}

### `max_retries` {#max_retries}

初次调用之外允许的额外尝试次数，必须大于等于 0，默认 2。

### `tools` {#tools}

限定适用工具，可填工具对象或名称；默认 `None`，表示所有工具。

### `retry_on` {#retry_on}

接受异常类型元组，或接收异常并返回布尔值的函数。默认 `default_retry_on` 会重试标记为可重试的模型错误及未分类异常。不匹配的异常直接抛出，不应用 `on_failure`。

### `on_failure` {#on_failure}

重试用尽后的行为。默认 `"continue"`，用 `ToolMessage` 把错误返回给模型，由模型决定如何继续；`"error"` 会重新抛出异常；也可传函数将异常转换为 `ToolMessage` 内容字符串。旧值 `"return_message"` 和 `"raise"` 已弃用。

### `backoff_factor` {#backoff_factor}

指数退避倍率，默认 `2.0`。等待时间的基值为 `initial_delay * backoff_factor ** retry_number`；设为 `0.0` 则每轮都以 `initial_delay` 为基值。

### `initial_delay` {#initial_delay}

首次重试前的基准等待时间，默认 `1.0` 秒。

### `max_delay` {#max_delay}

施加抖动前的退避上限，默认 `60.0` 秒。

### `jitter` {#jitter}

默认 `True`，在基准等待时间上加入 ±25% 的随机变化，以免多个请求同时重试。

## 示例 {#examples}

```python
from langchain.agents.middleware import ToolRetryMiddleware

retry = ToolRetryMiddleware(
    tools=["fetch_status"],
    retry_on=(TimeoutError, ConnectionError),
    max_retries=3,
)
```

把实例传入 `create_agent(..., middleware=[retry])`。如果工具可能写入数据或触发外部操作，请先确认重复调用可以安全处理。本页涵盖构造参数，工具钩子见英文原文。
