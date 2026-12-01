---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives
title: configurable_alternatives
kind: method
descriptionZh: 为可运行组件设置可在运行时选择的备选项。
qualifiedName: langchain_core.runnables.base.RunnableSerializable.configurable_alternatives
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L2932
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为可运行组件设置可在运行时选择的备选项。

## 签名 {#signature}

```python
def configurable_alternatives(self, which: ConfigurableField, *, default_key: str='default', prefix_keys: bool=False, **kwargs: Runnable[Input, Output] | Callable[[], Runnable[Input, Output]]) -> RunnableSerializable[Input, Output]:
    ...
```

## 说明 {#description}

**示例**

```python
from langchain_anthropic import ChatAnthropic
from langchain_core.runnables.utils import ConfigurableField
from langchain_openai import ChatOpenAI

model = ChatAnthropic(
    model_name="claude-sonnet-4-5-20250929"
).configurable_alternatives(
    ConfigurableField(id="llm"),
    default_key="anthropic",
    openai=ChatOpenAI(),
)

# uses the default model ChatAnthropic
print(model.invoke("which organization created you?").content)

# uses ChatOpenAI
print(
    model.with_config(configurable={"llm": "openai"})
    .invoke("which organization created you?")
    .content
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="which"></span>`which` | `ConfigurableField` | 是 | 用于选择备选项的 `ConfigurableField` 实例。 |
| <span id="default_key"></span>`default_key` | `str` | 否 | 未指定备选项时使用的默认键。 默认值：`'default'`。 |
| <span id="prefix_keys"></span>`prefix_keys` | `bool` | 否 | 是否在键前加上 `ConfigurableField` 的 ID。 默认值：`False`。 |
| <span id="kwargs"></span>`**kwargs` | `Runnable[Input, Output] \| Callable[[], Runnable[Input, Output]]` | 否 | 字典。键对应 `Runnable` 实例，或对应返回该实例的可调用对象。 |

## 返回值 {#returns}

`RunnableSerializable[Input, Output]`

已配置好各备选项的新 `Runnable`。
