---
source: https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig
title: RunnableConfig
kind: class
descriptionZh: 承载 Runnable 的运行选项、追踪信息和可配置值。
qualifiedName: langchain_core.runnables.config.RunnableConfig
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L57
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于配置 `Runnable` 的运行。

它是 `total=False` 的 `TypedDict`，各字段都可省略。可以通过 `merge_configs` 合并部分配置。执行父子步骤时，`var_child_runnable_config`（一个 `ContextVar`）可沿调用栈传递配置；子步骤会合并其配置，而不是替换整个父配置。

```python
# Parent sets tags
chain.invoke(input, config={"tags": ["parent"]})
# Child automatically inherits and can add:
# ensure_config({"tags": ["child"]}) -> {"tags": ["parent", "child"]}
```

## 签名 {#signature}

```python
RunnableConfig()
```

## 继承关系 {#extends}

- `TypedDict`

## 构造器 {#constructors}

```python
__init__(
    tags: list[str],
    metadata: dict[str, Any],
    callbacks: Callbacks,
    run_name: str,
    max_concurrency: int | None,
    recursion_limit: int,
    configurable: dict[str, Any],
    run_id: uuid.UUID | None,
)
```

| 名称 | 类型 |
| --- | --- |
| `tags` | `list[str]` |
| `metadata` | `dict[str, Any]` |
| `callbacks` | `Callbacks` |
| `run_name` | `str` |
| `max_concurrency` | `int \| None` |
| `recursion_limit` | `int` |
| `configurable` | `dict[str, Any]` |
| `run_id` | `uuid.UUID \| None` |

## 属性 {#properties}

- `tags`
- `metadata`
- `callbacks`
- `run_name`
- `max_concurrency`
- `recursion_limit`
- `configurable`
- `run_id`

## 字段说明 {#fields}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `tags` | `list[str]` | 当前调用及子调用的标签，可用于筛选。 |
| `metadata` | `dict[str, Any]` | 当前调用及子调用的元数据；建议使用字符串键及可 JSON 序列化的值。 |
| `callbacks` | `Callbacks` | 当前调用及子调用的回调。标签传给所有回调，元数据传给开始事件的回调。 |
| `run_name` | `str` | 追踪中的运行名称。通常默认为类名。 |
| `max_concurrency` | `int \| None` | 最大并行调用数。不提供时默认由 `ThreadPoolExecutor` 决定。 |
| `recursion_limit` | `int` | 最大递归次数，默认 `25`。 |
| `configurable` | `dict[str, Any]` | 可通过 `configurable_fields` 或 `configurable_alternatives` 配置的运行时值。 |
| `run_id` | `uuid.UUID \| None` | 追踪中此调用的唯一标识符。不提供时会生成新的 UUID。 |
