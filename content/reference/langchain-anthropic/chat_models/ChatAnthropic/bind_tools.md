---
source: https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/bind_tools
title: bind_tools
kind: method
descriptionZh: 将工具定义绑定到 Anthropic Claude 聊天模型。
status: translated
qualifiedName: langchain_anthropic.chat_models.ChatAnthropic.bind_tools
version: 1.7.10
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L2675
licenseSource: https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE
---

将可用作工具的对象绑定到 `ChatAnthropic`。


## 签名 {#signature}



```python
bind_tools(
    self,
    tools: Sequence[Mapping[str, Any] | type | Callable | BaseTool],
    *,
    tool_choice: dict[str, str] | str | None = None,
    parallel_tool_calls: bool | None = None,
    strict: bool | None = None,
    kwargs: Any = {},
) -> Runnable[LanguageModelInput, AIMessage]
```


## 说明和示例 {#description}


**示例：**


```python
from langchain_anthropic import ChatAnthropic
from pydantic import BaseModel, Field

class GetWeather(BaseModel):
    '''Get the current weather in a given location'''

    location: str = Field(..., description="The city and state, e.g. San Francisco, CA")

class GetPrice(BaseModel):
    '''Get the price of a specific product.'''

    product: str = Field(..., description="The product to look up.")

model = ChatAnthropic(model="claude-sonnet-4-5-20250929", temperature=0)
model_with_tools = model.bind_tools([GetWeather, GetPrice])
model_with_tools.invoke(
    "What is the weather like in San Francisco",
)
# -> AIMessage(
#     content=[
#         {'text': '<thinking>\nBased on the user\'s question, the relevant function to call is GetWeather, which requires the "location" parameter.\n\nThe user has directly specified the location as "San Francisco". Since San Francisco is a well known city, I can reasonably infer they mean San Francisco, CA without needing the state specified.\n\nAll the required parameters are provided, so I can proceed with the API call.\n</thinking>', 'type': 'text'},
#         {'text': None, 'type': 'tool_use', 'id': 'toolu_01SCgExKzQ7eqSkMHfygvYuu', 'name': 'GetWeather', 'input': {'location': 'San Francisco, CA'}}
#     ],
#     response_metadata={'id': 'msg_01GM3zQtoFv8jGQMW7abLnhi', 'model': 'claude-sonnet-4-5-20250929', 'stop_reason': 'tool_use', 'stop_sequence': None, 'usage': {'input_tokens': 487, 'output_tokens': 145}},
#     id='run-87b1331e-9251-4a68-acef-f0a018b639cc-0'
# )
```


## 参数 {#parameters}


| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| <span id="tools"></span>`tools` | `Sequence[Mapping[str, Any] \| type \| Callable \| BaseTool]` | 是 | 要绑定到该聊天模型的工具定义列表。支持 Anthropic 格式的工具架构，也支持 [`convert_to_openai_tool`](https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_openai_tool) 能处理的工具定义。 |
| <span id="tool_choice"></span>`tool_choice` | `dict[str, str] \| str \| None` | 否 | 指定必须调用的工具。可传入工具名称或 `{"type": "tool", "name": "<<tool_name>>"}` 来调用指定工具；传入 `'auto'`、`{"type": "auto"}` 或 `None` 可自动选择（也可以不调用工具）；传入 `'any'` 或 `{"type": "any"}` 要求至少调用一个工具。默认：`None`。 |
| <span id="parallel_tool_calls"></span>`parallel_tool_calls` | `bool \| None` | 否 | 设为 `False` 可禁止并行调用工具。默认：`None`（不指定，允许并行调用）。此参数自 `langchain-anthropic` 0.3.2 起可用。 |
| <span id="strict"></span>`strict` | `bool \| None` | 否 | 设为 `True` 时，对工具调用启用 Claude 的严格架构校验。详见[文档](https://docs.langchain.com/oss/python/integrations/chat/anthropic#strict-tool-use)。默认：`None`。 |
| <span id="kwargs"></span>`kwargs` | `Any` | 否 | 其他参数直接传给 `bind`。默认：`{}`。 |


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L2675)
