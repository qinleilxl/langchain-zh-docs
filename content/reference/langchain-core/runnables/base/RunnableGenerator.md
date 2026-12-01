---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator
title: RunnableGenerator
kind: class
descriptionZh: 运行生成器函数的可运行组件。
qualifiedName: langchain_core.runnables.base.RunnableGenerator
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4418
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

运行生成器函数的可运行组件。

可以直接实例化 `RunnableGenerator`，也可以在序列中使用生成器，由序列将其包装起来。

`RunnableGenerator` 可以在保留流式能力的前提下实现自定义逻辑，例如自定义输出解析器。如果生成器函数的签名为 `Iterator[A] -> Iterator[B]`，包装后可在收到上一步流式传来的数据时就生成输出片段。

**说明**

如果生成器函数使用 `A -> Iterator[B]` 这样的签名，必须等到上一步的输入完整后才能生成片段，则可以改用 `RunnableLambda` 包装。例如，多数语言模型需要拿到完整提示后才开始生成。

下面的示例展示 `RunnableGenerator` 的基本用法：

```python
from typing import Any, AsyncIterator, Iterator

from langchain_core.runnables import RunnableGenerator

def gen(input: Iterator[Any]) -> Iterator[str]:
    for token in ["Have", " a", " nice", " day"]:
        yield token

runnable = RunnableGenerator(gen)
runnable.invoke(None)  # "Have a nice day"
list(runnable.stream(None))  # ["Have", " a", " nice", " day"]
runnable.batch([None, None])  # ["Have a nice day", "Have a nice day"]

# Async version:
async def agen(input: AsyncIterator[Any]) -> AsyncIterator[str]:
    for token in ["Have", " a", " nice", " day"]:
        yield token

runnable = RunnableGenerator(agen)
await runnable.ainvoke(None)  # "Have a nice day"
[p async for p in runnable.astream(None)]  # ["Have", " a", " nice", " day"]
```

`RunnableGenerator` 便于在流式处理中加入自定义逻辑，示例如下：

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnableGenerator, RunnableLambda
from langchain_openai import ChatOpenAI
from langchain_core.output_parsers import StrOutputParser

model = ChatOpenAI()
chant_chain = (
    ChatPromptTemplate.from_template("Give me a 3 word chant about {topic}")
    | model
    | StrOutputParser()
)

def character_generator(input: Iterator[str]) -> Iterator[str]:
    for token in input:
        if "," in token or "." in token:
            yield "👏" + token
        else:
            yield token

runnable = chant_chain | character_generator
assert type(runnable.last) is RunnableGenerator
"".join(runnable.stream({"topic": "waste"}))  # Reduce👏, Reuse👏, Recycle👏.

# Note that RunnableLambda can be used to delay streaming of one step in a
# sequence until the previous step is finished:
def reverse_generator(input: str) -> Iterator[str]:
    # Yield characters of input in reverse order.
    for character in input[::-1]:
        yield character

runnable = chant_chain | RunnableLambda(reverse_generator)
"".join(runnable.stream({"topic": "waste"}))  # ".elcycer ,esuer ,ecudeR"
```

## 签名 {#signature}

```python
class RunnableGenerator(Runnable[Input, Output]):
    ...

def RunnableGenerator(self, transform: Callable[[Iterator[Input]], Iterator[Output]] | Callable[[AsyncIterator[Input]], AsyncIterator[Output]], atransform: Callable[[AsyncIterator[Input]], AsyncIterator[Output]] | None=None, *, name: str | None=None) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="transform"></span>`transform` | `Callable[[Iterator[Input]], Iterator[Output]] \| Callable[[AsyncIterator[Input]], AsyncIterator[Output]]` | 是 | 同步转换函数。 |
| <span id="atransform"></span>`atransform` | `Callable[[AsyncIterator[Input]], AsyncIterator[Output]] \| None` | 否 | 异步转换函数。 默认值：`None`。 |
| <span id="name"></span>`name` | `str \| None` | 否 | `Runnable` 的名称。 默认值：`None`。 |

## 继承关系 {#extends}

- `Runnable[Input, Output]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, transform: Callable[[Iterator[Input]], Iterator[Output]] | Callable[[AsyncIterator[Input]], AsyncIterator[Output]], atransform: Callable[[AsyncIterator[Input]], AsyncIterator[Output]] | None=None, *, name: str | None=None) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `transform` | `Callable[[Iterator[Input]], Iterator[Output]] \| Callable[[AsyncIterator[Input]], AsyncIterator[Output]]` |
| `atransform` | `Callable[[AsyncIterator[Input]], AsyncIterator[Output]] \| None` |
| `name` | `str \| None` |

## 属性 {#properties}

- <span id="member-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/name)
- <span id="member-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/InputType)
- <span id="member-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/OutputType)

## 方法 {#methods}

- <span id="member-get_input_schema-0"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/get_input_schema)
- <span id="member-get_output_schema-1"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/get_output_schema)
- <span id="member-transform-2"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/transform)
- <span id="member-stream-3"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/stream)
- <span id="member-invoke-4"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/invoke)
- <span id="member-atransform-5"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/atransform)
- <span id="member-astream-6"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/astream)
- <span id="member-ainvoke-7"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/ainvoke)

## 继承的成员 {#inherited-members}

- <span id="inherited-Runnable-input_schema-0"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：此 `Runnable` 所接受的输入类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-output_schema-1"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出模式。
- <span id="inherited-Runnable-config_specs-2"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)：列出此 `Runnable` 的可配置字段。
- <span id="inherited-Runnable-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取 `Runnable` 的名称。
- <span id="inherited-Runnable-get_input_jsonschema-1"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取表示 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_jsonschema-2"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取表示 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-3"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：此 `Runnable` 所接受的配置类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-get_config_jsonschema-4"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)
- <span id="inherited-Runnable-get_graph-5"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：将此 `Runnable` 表示为图并返回。
- <span id="inherited-Runnable-get_prompts-6"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示模板列表。
- <span id="inherited-Runnable-pipe-7"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将多个 `Runnable` 串联起来。
- <span id="inherited-Runnable-pick-8"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的 `dict` 中选取键。
- <span id="inherited-Runnable-assign-9"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：为此 `Runnable` 输出的 `dict` 添加字段。
- <span id="inherited-Runnable-batch-10"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认使用线程池执行器并发调用 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-11"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并发调用 `invoke`。
- <span id="inherited-Runnable-abatch-12"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认通过 `asyncio.gather` 并发运行 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-13"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并发调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-14"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-astream_events-15"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-16"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-bind-17"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-18"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-19"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-20"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-21"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-22"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-23"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-24"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-25"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。
