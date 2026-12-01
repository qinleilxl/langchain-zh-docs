---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable
title: Runnable
kind: class
descriptionZh: 可调用、批处理、流式处理并进行组合的工作单元。
qualifiedName: langchain_core.runnables.base.Runnable
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L197
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

统一定义调用、批处理、流式处理、转换和组合工作单元的接口。

## 常用方法 {#key-methods}

- `invoke` / `ainvoke`：将单个输入转换为输出。
- `batch` / `abatch`：批量将输入转换为输出。
- `stream` / `astream`：读出单次调用逐步产生的输出。
- `astream_log`：流式输出结果和选定的中间结果。

默认使用线程池并行执行批处理。名称以 `a` 开头的方法提供异步接口，默认可利用 asyncio 的线程池运行同步方法。子类可重写批处理方法，或提供原生异步实现。各方法均可接受可选的 `config`，用于运行配置、标签和追踪元数据。通过 `input_schema`、`output_schema` 和 `config_schema` 可查看相应的数据模式。

## 组合 {#composition}

使用 [`RunnableSequence`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence) 依序执行各步骤，将前一步输出交给下一步；可以使用 `|` 组合，也可以直接构造序列。[`RunnableParallel`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel) 并发执行各步骤，并将相同输入传给每个步骤。可用字典直接构造，也可把字典字面量放入序列。组合出的链自动支持同步、异步、批处理和流式接口。

```python
from langchain_core.runnables import RunnableLambda

# A RunnableSequence constructed using the `|` operator
sequence = RunnableLambda(lambda x: x + 1) | RunnableLambda(lambda x: x * 2)
sequence.invoke(1)  # 4
sequence.batch([1, 2, 3])  # [4, 6, 8]

# A sequence that contains a RunnableParallel constructed using a dict literal
sequence = RunnableLambda(lambda x: x + 1) | {
    "mul_2": RunnableLambda(lambda x: x * 2),
    "mul_5": RunnableLambda(lambda x: x * 5),
}
sequence.invoke(1)  # {'mul_2': 4, 'mul_5': 10}
```

## 调整行为 {#standard-methods}

`Runnable` 上的附加方法可配置重试策略、注册生命周期监听器或选择运行参数。这些方法也适用于由多个组件拼成的链。

```python
from langchain_core.runnables import RunnableLambda

import random

def add_one(x: int) -> int:
    return x + 1

def buggy_double(y: int) -> int:
    """Buggy code that will fail 70% of the time"""
    if random.random() > 0.3:
        print('This code failed, and will probably be retried!')  # noqa: T201
        raise ValueError('Triggered buggy code')
    return y * 2

sequence = (
    RunnableLambda(add_one) |
    RunnableLambda(buggy_double).with_retry( # Retry on failure
        stop_after_attempt=10,
        wait_exponential_jitter=False
    )
)

print(sequence.input_schema.model_json_schema()) # Show inferred input schema
print(sequence.output_schema.model_json_schema()) # Show inferred output schema
print(sequence.invoke(2)) # invoke the sequence (note the retry above!!)
```

## 调试和追踪 {#debugging-and-tracing}

链较长时，查看中间结果有助于排查问题。可以开启全局调试：

```python
from langchain_core.globals import set_debug

set_debug(True)
```

也可为特定的链传入现成或自定义的回调：

```python
from langchain_core.tracers import ConsoleCallbackHandler

chain.invoke(..., config={"callbacks": [ConsoleCallbackHandler()]})
```

如需图形界面，请参阅 [LangSmith](https://docs.langchain.com/langsmith/home)。

## 签名 {#signature}

```python
Runnable()
```

## 继承关系 {#extends}

- `ABC`
- `Generic[Input, Output]`

## 属性 {#properties}

- `name`
- `InputType`
- `OutputType`
- `input_schema`
- `output_schema`
- `config_specs`

## 方法 {#methods}

- [`get_name()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)
- [`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)
- [`get_input_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)
- [`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)
- [`get_output_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)
- [`config_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)
- [`get_config_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)
- [`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)
- [`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)
- [`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)
- [`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)
- [`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)
- [`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)
- [`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)
- [`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)
- [`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)
- [`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)
- [`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)
- [`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)
- [`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)
- [`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)
- [`astream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)
- [`stream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)
- [`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)
- [`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)
- [`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)
- [`with_config()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)
- [`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)
- [`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)
- [`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)
- [`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)
- [`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)
- [`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)
- [`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)
