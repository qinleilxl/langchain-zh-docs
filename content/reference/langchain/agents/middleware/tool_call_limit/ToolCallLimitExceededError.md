---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitExceededError"
title: "ToolCallLimitExceededError"
qualifiedName: "langchain.agents.middleware.tool_call_limit.ToolCallLimitExceededError"
descriptionZh: "超出工具调用次数上限时抛出的异常。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_call_limit.py#L105"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

超出工具调用次数上限时抛出的异常。

当配置将退出行为设为 `'error'`，且超过会话线程或单次运行的工具调用上限时，抛出此异常。

## 签名 {#signature}

```python
ToolCallLimitExceededError(
    thread_count: int,
    run_count: int,
    thread_limit: int | None,
    run_limit: int | None,
    tool_name: str | None = None,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="thread_count"></span>`thread_count` | `int` | 是 | 当前会话线程的工具调用次数。 |
| <span id="run_count"></span>`run_count` | `int` | 是 | 本次运行的工具调用次数。 |
| <span id="thread_limit"></span>`thread_limit` | `int \| None` | 是 | 会话线程的工具调用上限（如已设置）。 |
| <span id="run_limit"></span>`run_limit` | `int \| None` | 是 | 单次运行的工具调用上限（如已设置）。 |
| <span id="tool_name"></span>`tool_name` | `str \| None` | 否 | 设有上限的工具名称；如果对所有工具设限，则为 `None`。默认值：`None`。 |

## 继承关系 {#extends}

- [`Exception`](https://docs.python.org/3/library/exceptions.html#Exception)

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    thread_count: int,
    run_count: int,
    thread_limit: int | None,
    run_limit: int | None,
    tool_name: str | None = None,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `thread_count` | `int` |
| `run_count` | `int` |
| `thread_limit` | `int \| None` |
| `run_limit` | `int \| None` |
| `tool_name` | `str \| None` |

## 属性 {#properties}

- <span id="member-thread_count-0"></span>[`thread_count`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitExceededError/thread_count)：抛出异常时当前会话线程记录的工具调用次数。
- <span id="member-run_count-1"></span>[`run_count`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitExceededError/run_count)：抛出异常时本次运行记录的工具调用次数。
- <span id="member-thread_limit-2"></span>[`thread_limit`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitExceededError/thread_limit)：该异常关联的会话线程工具调用上限；未设置时为 `None`。
- <span id="member-run_limit-3"></span>[`run_limit`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitExceededError/run_limit)：该异常关联的单次运行工具调用上限；未设置时为 `None`。
- <span id="member-tool_name-4"></span>[`tool_name`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitExceededError/tool_name)：达到上限的工具名称；若上限针对所有工具，则为 `None`。
