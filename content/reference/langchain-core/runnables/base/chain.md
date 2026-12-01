---
source: https://reference.langchain.com/python/langchain-core/runnables/base/chain
title: chain
kind: function
descriptionZh: 用装饰器将函数转换成 `Runnable`。
qualifiedName: langchain_core.runnables.base.chain
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L6678
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用装饰器将函数转换成 `Runnable`。

`Runnable` 使用函数名作为自身名称。函数调用的其他可运行组件会作为依赖项被追踪。

## 签名 {#signature}

```python
@overload
def chain(func: Callable[[Input], Coroutine[Any, Any, Output]]) -> Runnable[Input, Output]:
    ...

@overload
def chain(func: Callable[[Input], Iterator[Output]]) -> Runnable[Input, Output]:
    ...

@overload
def chain(func: Callable[[Input], AsyncIterator[Output]]) -> Runnable[Input, Output]:
    ...

@overload
def chain(func: Callable[[Input], Output]) -> Runnable[Input, Output]:
    ...

def chain(func: Callable[[Input], Output] | Callable[[Input], Iterator[Output]] | Callable[[Input], Coroutine[Any, Any, Output]] | Callable[[Input], AsyncIterator[Output]]) -> Runnable[Input, Output]:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.runnables import chain
from langchain_core.prompts import PromptTemplate
from langchain_openai import OpenAI

@chain
def my_func(fields):
    prompt = PromptTemplate("Hello, {name}!")
    model = OpenAI()
    formatted = prompt.invoke(**fields)

    for chunk in model.stream(formatted):
        yield chunk
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Callable[[Input], Output] \| Callable[[Input], Iterator[Output]] \| Callable[[Input], Coroutine[Any, Any, Output]] \| Callable[[Input], AsyncIterator[Output]]` | 是 | 一个可调用对象。 |

## 返回值 {#returns}

`Runnable[Input, Output]`

一个 `Runnable`。
