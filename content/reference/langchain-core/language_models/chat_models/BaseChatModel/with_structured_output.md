---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/with_structured_output
title: with_structured_output
kind: method
descriptionZh: 为聊天模型封装符合给定模式的结构化输出。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.with_structured_output
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L2428
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回一个新的 `Runnable`，按给定模式解析模型输出。

## 签名 {#signature}

```python
with_structured_output(
    self,
    schema: builtins.dict[str, Any] | type,
    *,
    include_raw: bool = False,
    **kwargs: Any,
) -> Runnable[LanguageModelInput, builtins.dict[str, Any] | BaseModel]
```

## 说明 {#description}

**Pydantic 模式（`include_raw=False`）**

```python
from pydantic import BaseModel

class AnswerWithJustification(BaseModel):
    '''An answer to the user question along with justification for the answer.'''

    answer: str
    justification: str

model = ChatModel(model="model-name", temperature=0)
structured_model = model.with_structured_output(AnswerWithJustification)

structured_model.invoke(
    "What weighs more a pound of bricks or a pound of feathers"
)

# -> AnswerWithJustification(
#     answer='They weigh the same',
#     justification='Both a pound of bricks and a pound of feathers weigh one pound. The weight is the same, but the volume or density of the objects may differ.'
# )
```

**Pydantic 模式（`include_raw=True`）**

```python
from pydantic import BaseModel

class AnswerWithJustification(BaseModel):
    '''An answer to the user question along with justification for the answer.'''

    answer: str
    justification: str

model = ChatModel(model="model-name", temperature=0)
structured_model = model.with_structured_output(
    AnswerWithJustification, include_raw=True
)

structured_model.invoke(
    "What weighs more a pound of bricks or a pound of feathers"
)
# -> {
#     'raw': AIMessage(content='', additional_kwargs={'tool_calls': [{'id': 'call_Ao02pnFYXD6GN1yzc0uXPsvF', 'function': {'arguments': '{"answer":"They weigh the same.","justification":"Both a pound of bricks and a pound of feathers weigh one pound. The weight is the same, but the volume or density of the objects may differ."}', 'name': 'AnswerWithJustification'}, 'type': 'function'}]}),
#     'parsed': AnswerWithJustification(answer='They weigh the same.', justification='Both a pound of bricks and a pound of feathers weigh one pound. The weight is the same, but the volume or density of the objects may differ.'),
#     'parsing_error': None
# }
```

**字典模式（`include_raw=False`）**

```python
from pydantic import BaseModel
from langchain_core.utils.function_calling import convert_to_openai_tool

class AnswerWithJustification(BaseModel):
    '''An answer to the user question along with justification for the answer.'''

    answer: str
    justification: str

dict_schema = convert_to_openai_tool(AnswerWithJustification)
model = ChatModel(model="model-name", temperature=0)
structured_model = model.with_structured_output(dict_schema)

structured_model.invoke(
    "What weighs more a pound of bricks or a pound of feathers"
)
# -> {
#     'answer': 'They weigh the same',
#     'justification': 'Both a pound of bricks and a pound of feathers weigh one pound. The weight is the same, but the volume and density of the two substances differ.'
# }
```

从 `langchain-core` 0.2.26 起，支持 `TypedDict` 类。

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `schema` | `builtins.dict[str, Any] \| type` | 是 | 输出模式。支持 OpenAI 函数或工具模式、JSON Schema、`TypedDict` 类或 Pydantic 类。使用 Pydantic 类时，返回该类的实例，并验证模型生成的字段；其他模式返回字典，不做 Pydantic 验证。有关字段类型和描述，参阅 `langchain_core.utils.function_calling.convert_to_openai_tool`。 |
| `include_raw` | `bool` | 否 | 为 `False` 时只返回解析结果，解析失败则抛出异常。为 `True` 时返回包含 `raw`、`parsed` 和 `parsing_error` 的字典。模型拒绝请求时会产生 `ModelRefusalError`；如果 `include_raw=True`，则放在 `parsing_error` 中。 默认： `False`。 |

## 返回值 {#returns}

`Runnable[LanguageModelInput, builtins.dict[str, Any] | BaseModel]`

返回一个接收聊天模型输入的 `Runnable`。

- `include_raw=False`：若模式为 Pydantic 类，返回该类的实例；否则返回字典。
- `include_raw=True`：返回包含三个键的字典。`raw` 为原始 `BaseMessage`，`parsed` 为解析结果（解析出错时为 `None`），`parsing_error` 为捕获的异常（成功时为 `None`）。
