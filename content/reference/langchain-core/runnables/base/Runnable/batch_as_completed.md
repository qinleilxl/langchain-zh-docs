---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed
title: batch_as_completed
kind: method
descriptionZh: 对一批输入并行执行 Runnable，并按完成顺序返回结果。
qualifiedName: langchain_core.runnables.base.Runnable.batch_as_completed
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1065
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

对输入序列并行执行 `invoke`。每项结束后，都会产出原始输入的索引及其结果，无需等待整个批次完成。

## 签名 {#signature}

```python
batch_as_completed(
    self,
    inputs: Sequence[Input],
    config: RunnableConfig | Sequence[RunnableConfig] | None = None,
    *,
    return_exceptions: bool = False,
    **kwargs: Any | None,
) -> Iterator[tuple[int, Output | Exception]]
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `inputs` | `Sequence[Input]` | 是 | 传给 `Runnable` 的一组输入。 |
| `config` | `RunnableConfig \| Sequence[RunnableConfig] \| None` | 否 | 执行配置。可用 `tags` 和 `metadata` 记录追踪信息，用 `max_concurrency` 限制并发。可为整个批次配置一次，或为各输入提供对应的配置。 默认： `None`。 |
| `return_exceptions` | `bool` | 否 | 是否把异常作为结果返回，而不是抛出。 默认： `False`。 |
| `**kwargs` | `Any \| None` | 否 | 传给 `Runnable` 的其他关键字参数。 |
