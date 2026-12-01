---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind
title: bind
kind: method
descriptionZh: 将参数绑定到 `Runnable`，并返回新的 `Runnable`。
qualifiedName: langchain_core.runnables.base.Runnable.bind
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1903
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将参数绑定到 `Runnable`，并返回新的 `Runnable`。

如果链里的某个 `Runnable` 需要一个参数，但前一步没有输出该参数，用户也没有提供，可以使用此方法。

## 签名 {#signature}

```python
def bind(self, **kwargs: Any) -> Runnable[Input, Output]:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_ollama import ChatOllama
from langchain_core.output_parsers import StrOutputParser

model = ChatOllama(model="llama3.1")

# Without bind
chain = model | StrOutputParser()

chain.invoke("Repeat quoted words exactly: 'One two three four five.'")
# Output is 'One two three four five.'

# With bind
chain = model.bind(stop=["three"]) | StrOutputParser()

chain.invoke("Repeat quoted words exactly: 'One two three four five.'")
# Output is 'One two'
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 要绑定到 `Runnable` 的参数。 |

## 返回值 {#returns}

`Runnable[Input, Output]`

已绑定这些参数的新 `Runnable`。
