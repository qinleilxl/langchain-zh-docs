---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/function_calling/tool_example_to_messages"
title: "tool_example_to_messages"
qualifiedName: "langchain_core.utils.function_calling.tool_example_to_messages"
descriptionZh: "将结构化提取示例转换为可传给聊天模型的消息列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/function_calling.py#L620"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将结构化提取示例转换为可传给聊天模型的消息列表。

**Beta 功能。** 此适配器把单个提取示例组织成如下消息序列：

1. [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)：提供要提取信息的原文。
2. [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：把提取结果编码为模型发出的工具调用。
3. [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)：逐一确认示例中的工具调用。某些聊天模型主要针对智能体任务做了优化，因此在提取示例里也需要这些确认消息。

如果传入非空的 `ai_response`，列表末尾还会追加一条包含该回复的 `AIMessage`。

## 签名 {#signature}

~~~python
tool_example_to_messages(
    input: str,
    tool_calls: list[BaseModel],
    tool_outputs: list[str] | None = None,
    *,
    ai_response: str | None = None,
) -> list[BaseMessage]
~~~

## 参数 {#parameters}

- <span id="input"></span>`input`（`str`）：示例中的用户输入。
- <span id="tool_calls"></span>`tool_calls`（`list[BaseModel]`）：用 Pydantic v2 模型实例表示的工具调用列表。模型类名作为函数名，模型数据序列化后作为参数。
- <span id="tool_outputs"></span>`tool_outputs`（`list[str] | None`）：与工具调用一一对应的输出文本。默认值为 `None`，此时为每次调用填入占位文本。
- <span id="ai_response"></span>`ai_response`（`str | None`）：最后一条 `AIMessage` 的内容。默认值为 `None`。

## 返回值 {#returns}

`list[BaseMessage]`：可传入聊天模型的消息列表。此函数只创建消息，不会调用模型或执行工具。

## 异常 {#raises}

显式提供的 `tool_outputs` 与 `tool_calls` 长度不一致时，抛出 `ValueError`。

## 示例 {#examples}

### 把人物信息提取示例转换为消息 {#example-1}

~~~python
from typing import Optional
from pydantic import BaseModel, Field
from langchain_openai import ChatOpenAI


class Person(BaseModel):
    '''Information about a person.'''

    name: str | None = Field(..., description="The name of the person")
    hair_color: str | None = Field(
        ..., description="The color of the person's hair if known"
    )
    height_in_meters: str | None = Field(..., description="Height in METERS")


examples = [
    (
        "The ocean is vast and blue. It's more than 20,000 feet deep.",
        Person(name=None, height_in_meters=None, hair_color=None),
    ),
    (
        "Fiona traveled far from France to Spain.",
        Person(name="Fiona", height_in_meters=None, hair_color=None),
    ),
]


messages = []

for txt, tool_call in examples:
    messages.extend(tool_example_to_messages(txt, [tool_call]))
~~~

上游示例预设已导入 `tool_example_to_messages`。其中的 `ChatOpenAI` 导入需要 `langchain-openai`，但示例没有实例化模型，也不会发送 API 请求。
