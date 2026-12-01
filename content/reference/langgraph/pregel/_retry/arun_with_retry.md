---
source: https://reference.langchain.com/python/langgraph/pregel/_retry/arun_with_retry
title: arun_with_retry
kind: function
descriptionZh: 异步执行 Pregel 任务，并按策略重试。
qualifiedName: langgraph.pregel._retry.arun_with_retry
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_retry.py#L706
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步执行 Pregel 任务，并按策略重试。

## 签名 {#signature}

```python
async def arun_with_retry(
    task: PregelExecutableTask,
    retry_policy: Sequence[RetryPolicy] | None,
    stream: bool = False,
    configurable: dict[str, Any] | None = None,
) -> None: ...
```

## 参数 {#parameters}

- `task`：要执行的 Pregel 任务。
- `retry_policy`：可用的重试策略序列；任务自身提供策略时优先使用任务策略。
- `stream`：是否走异步流式执行路径，而不是直接调用任务。
- `configurable`：可合并进任务配置的运行参数。

## 说明 {#notes}

每次尝试前清空任务此前的待提交写入；匹配重试策略的异常按该策略等待并重试，直到达到尝试次数上限。任务配置了有效超时时，异步路径会应用该超时策略。
