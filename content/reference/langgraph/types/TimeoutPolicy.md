---
source: https://reference.langchain.com/python/langgraph/types/TimeoutPolicy
title: TimeoutPolicy
kind: class
descriptionZh: 配置节点每次尝试的超时策略。
qualifiedName: langgraph.types.TimeoutPolicy
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L461
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

设置节点每次执行尝试的超时。

**注意：协作式取消**

超时依靠 asyncio 的取消机制。如果节点同步调用 `time.sleep()`，或执行其他会占用 GIL 的 CPU 密集型工作，超时要等事件循环重新取得控制权后才会触发。

**注意：内联回调分发**

当 `refresh_on="auto"` 时，节点本身或其任意后代在执行期间触发回调事件，内部处理器都会刷新超时计时。

## 签名 {#signature}

```python
TimeoutPolicy(
    self,
    *,
    run_timeout: float | timedelta | None = None,
    idle_timeout: float | timedelta | None = None,
    refresh_on: Literal['auto', 'heartbeat'] = 'auto',
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    *,
    run_timeout: float | timedelta | None = None,
    idle_timeout: float | timedelta | None = None,
    refresh_on: Literal['auto', 'heartbeat'] = 'auto',
) -> None
```

| 名称 | 类型 |
|------|------|
| `run_timeout` | `float \| timedelta \| None` |
| `idle_timeout` | `float \| timedelta \| None` |
| `refresh_on` | `Literal['auto', 'heartbeat']` |


## 属性 {#properties}

- `run_timeout`
- `idle_timeout`
- `refresh_on`

## 方法 {#methods}

- [`coerce()`](https://reference.langchain.com/python/langgraph/types/TimeoutPolicy/coerce)
