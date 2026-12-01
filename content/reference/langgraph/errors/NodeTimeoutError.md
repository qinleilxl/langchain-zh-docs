---
source: https://reference.langchain.com/python/langgraph/errors/NodeTimeoutError
title: NodeTimeoutError
kind: class
descriptionZh: 节点调用超过配置的超时上限时引发的异常。
qualifiedName: langgraph.errors.NodeTimeoutError
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/errors.py#L232
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

节点调用超过所配置的任意一个超时上限时引发此异常。

此类**不继承**内置的 `TimeoutError`（`OSError` 的子类），以便默认的 `RetryPolicy` 将其视为可以重试的错误。

`idle_timeout` 和 `run_timeout` 反映发生错误时的配置值；未配置的项为 `None`。`kind` 和 `timeout` 指明触发的是哪一种超时及其时限。

## 签名 {#signature}

```python
NodeTimeoutError(
    self,
    node: str,
    elapsed: float,
    *,
    kind: Literal['idle', 'run'],
    idle_timeout: float | None = None,
    run_timeout: float | None = None,
)
```

## 继承 {#extends}

- `Exception`

## 构造函数 {#constructors}

```python
__init__(
    self,
    node: str,
    elapsed: float,
    *,
    kind: Literal['idle', 'run'],
    idle_timeout: float | None = None,
    run_timeout: float | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `node` | `str` |
| `elapsed` | `float` |
| `kind` | `Literal['idle', 'run']` |
| `idle_timeout` | `float \| None` |
| `run_timeout` | `float \| None` |


## 属性 {#properties}

- `node`
- `timeout`
- `run_timeout`
- `idle_timeout`
- `elapsed`
- `kind`
