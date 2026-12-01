---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields
title: configurable_fields
kind: method
descriptionZh: 将指定字段设为可在运行时配置。
qualifiedName: langchain_core.runnables.base.RunnableSerializable.configurable_fields
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L2874
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为部分 `Runnable` 字段声明运行时配置，调用时可通过 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig) 覆盖。

## 签名 {#signature}

```python
configurable_fields(
    self,
    **kwargs: AnyConfigurableField,
) -> RunnableSerializable[Input, Output]
```

## 说明 {#description}

**示例**

```python
from langchain_core.runnables import ConfigurableField
from langchain_openai import ChatOpenAI

model = ChatOpenAI(max_tokens=20).configurable_fields(
    max_tokens=ConfigurableField(
        id="output_token_number",
        name="Max tokens in the output",
        description="The maximum number of tokens in the output",
    )
)

# max_tokens = 20
print(
    "max_tokens_20: ", model.invoke("tell me something about chess").content
)

# max_tokens = 200
print(
    "max_tokens_200: ",
    model.with_config(configurable={"output_token_number": 200})
    .invoke("tell me something about chess")
    .content,
)
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `**kwargs` | `AnyConfigurableField` | 否 | 要设为可配置的字段，键为字段名，值为相应的 `ConfigurableField`。 |

## 返回值 {#returns}

`RunnableSerializable[Input, Output]`

返回配置了相应字段的新的 `Runnable`。
