---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel
title: RunnableParallel
kind: class
descriptionZh: 让多个 Runnable 并行处理同一个输入。
qualifiedName: langchain_core.runnables.base.RunnableParallel
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L3883
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

LangChain 的两种基础组合方式之一，另一种是 [`RunnableSequence`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence)。它向各步骤传入相同输入，返回以步骤名为键的输出映射。可直接实例化，或在序列组合中使用字典字面量。

**示例：并行运行多个步骤**

```python
from langchain_core.runnables import RunnableLambda

def add_one(x: int) -> int:
    return x + 1

def mul_two(x: int) -> int:
    return x * 2

def mul_three(x: int) -> int:
    return x * 3

runnable_1 = RunnableLambda(add_one)
runnable_2 = RunnableLambda(mul_two)
runnable_3 = RunnableLambda(mul_three)

sequence = runnable_1 | {  # this dict is coerced to a RunnableParallel
    "mul_two": runnable_2,
    "mul_three": runnable_3,
}
# Or equivalently:
# sequence = runnable_1 | RunnableParallel(
#     {"mul_two": runnable_2, "mul_three": runnable_3}
# )
# Also equivalently:
# sequence = runnable_1 | RunnableParallel(
#     mul_two=runnable_2,
#     mul_three=runnable_3,
# )

sequence.invoke(1)
await sequence.ainvoke(1)

sequence.batch([1, 2, 3])
await sequence.abatch([1, 2, 3])
```

也可同时消费两个 `Runnable` 的流式结果：

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnableParallel
from langchain_openai import ChatOpenAI

model = ChatOpenAI()
joke_chain = (
    ChatPromptTemplate.from_template("tell me a joke about {topic}") | model
)
poem_chain = (
    ChatPromptTemplate.from_template("write a 2-line poem about {topic}")
    | model
)

runnable = RunnableParallel(joke=joke_chain, poem=poem_chain)

# Display stream
output = {key: "" for key, _ in runnable.output_schema()}
for chunk in runnable.stream({"topic": "bear"}):
    for key in chunk:
        output[key] = output[key] + chunk[key].content
    print(output)  # noqa: T201
```

## 签名 {#signature}

```python
RunnableParallel(
    self,
    steps__: Mapping[str, Runnable[Input, Any] | Callable[[Input], Any] | Mapping[str, Runnable[Input, Any] | Callable[[Input], Any]]] | None = None,
    **kwargs: Runnable[Input, Any] | Callable[[Input], Any] | Mapping[str, Runnable[Input, Any] | Callable[[Input], Any]],
)
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `steps__` | `Mapping[str, Runnable[Input, Any] \| Callable[[Input], Any] \| Mapping[str, Runnable[Input, Any] \| Callable[[Input], Any]]] \| None` | 否 | 要并行运行的各步骤。 默认： `None`。 |
| `**kwargs` | `Runnable[Input, Any] \| Callable[[Input], Any] \| Mapping[str, Runnable[Input, Any] \| Callable[[Input], Any]]` | 否 | 以关键字参数指定的其他步骤。 |

## 继承关系 {#extends}

- `RunnableSerializable[Input, dict[str, Any]]`

## 构造器 {#constructors}

```python
__init__(
    self,
    steps__: Mapping[str, Runnable[Input, Any] | Callable[[Input], Any] | Mapping[str, Runnable[Input, Any] | Callable[[Input], Any]]] | None = None,
    **kwargs: Runnable[Input, Any] | Callable[[Input], Any] | Mapping[str, Runnable[Input, Any] | Callable[[Input], Any]],
) -> None
```

| 名称 | 类型 |
| --- | --- |
| `steps__` | `Mapping[str, Runnable[Input, Any] \| Callable[[Input], Any] \| Mapping[str, Runnable[Input, Any] \| Callable[[Input], Any]]] \| None` |
| `kwargs` | `Runnable[Input, Any] \| Callable[[Input], Any] \| Mapping[str, Runnable[Input, Any] \| Callable[[Input], Any]]` |

## 属性 {#properties}

- `steps__`
- `model_config`
- `InputType`
- `config_specs`

## 方法 {#methods}

- [`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/is_lc_serializable)
- [`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/get_lc_namespace)
- [`get_name()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/get_name)
- [`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/get_input_schema)
- [`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/get_output_schema)
- [`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/get_graph)
- [`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/invoke)
- [`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/ainvoke)
- [`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/transform)
- [`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/stream)
- [`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/atransform)
- [`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/astream)
