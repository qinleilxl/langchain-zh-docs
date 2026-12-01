---
title: "(Deprecated) experimental Anthropic tools wrapper integration"
titleZh: "Anthropic 实验性工具封装集成（已弃用）"
source: "https://docs.langchain.com/oss/python/integrations/chat/anthropic_functions"
status: "translated"
descriptionZh: "使用 LangChain Python 接入实验性 Anthropic 工具封装对话模型（已弃用）。"
integration:
  name: ChatAnthropicTools
  pypi: langchain-anthropic
---

# Anthropic 实验性工具封装集成（已弃用）

> [!WARNING]
>
> **Anthropic API 已正式支持工具调用，因此不再需要这一变通方案。请改用 [ChatAnthropic](/oss/integrations/chat/anthropic)，并确保安装 `langchain-anthropic>=0.1.15`。**
>


本笔记本介绍一种 Anthropic 的实验性封装，为其提供工具调用和结构化输出功能。它遵循 [Anthropic 工具使用指南](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)。

封装来自 `langchain-anthropic` 包，还依赖可选的 `defusedxml` 来解析大语言模型输出的 XML。

注意：这是一项测试版功能，Anthropic 的正式工具调用实现将取代它。在此之前，可用它做测试和试验。

```python
pip install -qU langchain-anthropic defusedxml
from langchain_anthropic.experimental import ChatAnthropicTools
```

## 绑定工具 {#tool-binding}

`ChatAnthropicTools` 提供 `bind_tools` 方法，可以将 Pydantic 模型或 BaseTool 工具传给大语言模型。

```python
from pydantic import BaseModel


class Person(BaseModel):
    name: str
    age: int


model = ChatAnthropicTools(model="claude-3-opus-20240229").bind_tools(tools=[Person])
model.invoke("I am a 27 year old named Erick")
```

```text
AIMessage(content='', additional_kwargs={'tool_calls': [{'function': {'name': 'Person', 'arguments': '{"name": "Erick", "age": "27"}'}, 'type': 'function'}]})
```

## 结构化输出 {#structured-output}

`ChatAnthropicTools` 也实现了用于提取值的 [`with_structured_output` 规范](/oss/langchain/structured-output)。注意：它可能不如原生支持工具调用的模型稳定。

```python
chain = ChatAnthropicTools(model="claude-3-opus-20240229").with_structured_output(
    Person
)
chain.invoke("I am a 27 year old named Erick")
```

```text
Person(name='Erick', age=27)
```
