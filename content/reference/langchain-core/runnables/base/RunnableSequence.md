---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence
title: RunnableSequence
kind: class
descriptionZh: 顺序执行多个 Runnable，逐步传递输出。
qualifiedName: langchain_core.runnables.base.RunnableSequence
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L3094
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

上一步的输出会作为下一步的输入。可直接构造，也可使用 `|` 运算符组合，其中至少一个操作数是 `Runnable`。

序列支持同步、异步和批处理。批处理依顺序调用各组件的批处理方法；默认使用线程池或异步并发，对以 I/O 为主的步骤通常比逐次调用更快。

如果所有组件都实现 `transform`，输入到输出可全程流式处理。如果有组件未实现此方法，则要等最后一个阻塞组件执行结束后，才会开始向下游流式输出。

**流式注意事项：** `RunnableLambda` 默认不支持 `transform`。如果需要 `stream` 或 `astream`，请留意它在序列中的位置。可继承 `Runnable` 并实现 `transform`，对自定义逻辑提供流式支持。

**示例：将函数连成序列**

```python
from langchain_core.runnables import RunnableLambda

def add_one(x: int) -> int:
    return x + 1

def mul_two(x: int) -> int:
    return x * 2

runnable_1 = RunnableLambda(add_one)
runnable_2 = RunnableLambda(mul_two)
sequence = runnable_1 | runnable_2
# Or equivalently:
# sequence = RunnableSequence(first=runnable_1, last=runnable_2)
sequence.invoke(1)
await sequence.ainvoke(1)

sequence.batch([1, 2, 3])
await sequence.abatch([1, 2, 3])
```

**示例：流式解析语言模型生成的 JSON**

```python
from langchain_core.output_parsers.json import SimpleJsonOutputParser
from langchain_openai import ChatOpenAI

prompt = PromptTemplate.from_template(
    "In JSON format, give me a list of {topic} and their "
    "corresponding names in French, Spanish and in a "
    "Cat Language."
)

model = ChatOpenAI()
chain = prompt | model | SimpleJsonOutputParser()

async for chunk in chain.astream({"topic": "colors"}):
    print("-")  # noqa: T201
    print(chunk, sep="", flush=True)  # noqa: T201
```

## 签名 {#signature}

```python
RunnableSequence(
    self,
    *steps: RunnableLike[Any, Any],
    name: str | None = None,
    first: Runnable[Any, Any] | None = None,
    middle: list[Runnable[Any, Any]] | None = None,
    last: Runnable[Any, Any] | None = None,
)
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `steps` | `RunnableLike[Any, Any]` | 否 | 序列包含的步骤。 默认： `()`。 |
| `name` | `str \| None` | 否 | `Runnable` 的名称。 默认： `None`。 |
| `first` | `Runnable[Any, Any] \| None` | 否 | 序列的第一步。 默认： `None`。 |
| `middle` | `list[Runnable[Any, Any]] \| None` | 否 | 序列的中间步骤。 默认： `None`。 |
| `last` | `Runnable[Any, Any] \| None` | 否 | 序列的最后一步。 默认： `None`。 |

## 继承关系 {#extends}

- `RunnableSerializable[Input, Output]`

## 构造器 {#constructors}

```python
__init__(
    self,
    *steps: RunnableLike[Any, Any],
    name: str | None = None,
    first: Runnable[Any, Any] | None = None,
    middle: list[Runnable[Any, Any]] | None = None,
    last: Runnable[Any, Any] | None = None,
) -> None
```

| 名称 | 类型 |
| --- | --- |
| `steps` | `RunnableLike[Any, Any]` |
| `name` | `str \| None` |
| `first` | `Runnable[Any, Any] \| None` |
| `middle` | `list[Runnable[Any, Any]] \| None` |
| `last` | `Runnable[Any, Any] \| None` |

## 属性 {#properties}

- `first`
- `middle`
- `last`
- `steps`
- `model_config`
- `InputType`
- `OutputType`
- `config_specs`

## 方法 {#methods}

- [`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/get_lc_namespace)
- [`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/is_lc_serializable)
- [`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/get_input_schema)
- [`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/get_output_schema)
- [`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/get_graph)
- [`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/invoke)
- [`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/ainvoke)
- [`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/batch)
- [`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/abatch)
- [`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/transform)
- [`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/stream)
- [`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/atransform)
- [`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/astream)
