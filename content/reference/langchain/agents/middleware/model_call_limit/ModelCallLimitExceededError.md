---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitExceededError"
title: "ModelCallLimitExceededError"
qualifiedName: "langchain.agents.middleware.model_call_limit.ModelCallLimitExceededError"
descriptionZh: "超出模型调用次数上限时抛出的异常。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_call_limit.py#L63"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

超出模型调用次数上限时抛出的异常。

当配置将退出行为设为 `'error'`，且超过会话线程或单次运行的模型调用上限时，抛出此异常。

## 签名 {#signature}

```python
ModelCallLimitExceededError(
    thread_count: int,
    run_count: int,
    thread_limit: int | None,
    run_limit: int | None,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="thread_count"></span>`thread_count` | `int` | 是 | 当前会话线程的模型调用次数。 |
| <span id="run_count"></span>`run_count` | `int` | 是 | 本次运行的模型调用次数。 |
| <span id="thread_limit"></span>`thread_limit` | `int \| None` | 是 | 会话线程的模型调用上限（如已设置）。 |
| <span id="run_limit"></span>`run_limit` | `int \| None` | 是 | 单次运行的模型调用上限（如已设置）。 |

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
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `thread_count` | `int` |
| `run_count` | `int` |
| `thread_limit` | `int \| None` |
| `run_limit` | `int \| None` |

## 属性 {#properties}

- <span id="member-thread_count-0"></span>[`thread_count`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitExceededError/thread_count)：抛出异常时当前会话线程记录的模型调用次数。
- <span id="member-run_count-1"></span>[`run_count`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitExceededError/run_count)：抛出异常时本次运行记录的模型调用次数。
- <span id="member-thread_limit-2"></span>[`thread_limit`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitExceededError/thread_limit)：该异常关联的会话线程模型调用上限；未设置时为 `None`。
- <span id="member-run_limit-3"></span>[`run_limit`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitExceededError/run_limit)：该异常关联的单次运行模型调用上限；未设置时为 `None`。
