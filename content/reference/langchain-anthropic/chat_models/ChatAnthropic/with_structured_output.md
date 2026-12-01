---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/with_structured_output"
title: "with_structured_output"
kind: "method"
descriptionZh: "为模型添加一层封装，使输出符合给定的架构。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.with_structured_output"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L2880"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

为模型添加一层封装，使输出符合给定的架构。

更多说明和示例见 [LangChain 文档](https://docs.langchain.com/oss/python/integrations/chat/anthropic#structured-output)。


## 签名 {#signature}


~~~python
with_structured_output(
    self,
    schema: dict | type,
    *,
    include_raw: bool = False,
    method: Literal["function_calling", "json_schema"] = "function_calling",
    **kwargs: Any,
) -> Runnable[LanguageModelInput, dict | BaseModel]
~~~


## 说明 {#description}

**示例：**


~~~python
from langchain_anthropic import ChatAnthropic
from pydantic import BaseModel, Field

model = ChatAnthropic(model="claude-sonnet-4-5")

class Movie(BaseModel):
    """A movie with details."""
    title: str = Field(..., description="The title of the movie")
    year: int = Field(..., description="The year the movie was released")
    director: str = Field(..., description="The director of the movie")
    rating: float = Field(..., description="The movie's rating out of 10")

model_with_structure = model.with_structured_output(Movie, method="json_schema")
response = model_with_structure.invoke("Provide details about the movie Inception")
print(response)
# -> Movie(title="Inception", year=2010, director="Christopher Nolan", rating=8.8)
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="schema"></span>`schema` | `dict \| type` | 是 | 输出架构。可传入 Anthropic 工具架构、OpenAI 函数或工具架构、JSON Schema、`TypedDict` 类或 Pydantic 类。如果传入 Pydantic 类，输出会是该类的实例，且生成的字段会经过该类验证。否则，输出为未经验证的字典。使用 Pydantic 或 `TypedDict` 类时，如何正确指定字段的类型与说明，详见 `langchain_core.utils.function_calling.convert_to_openai_tool`。 |
| <span id="include_raw"></span>`include_raw` | `bool` | 否 | 若为 `False`，仅返回解析后的结构化输出，解析出错时抛出异常。若为 `True`，同时返回模型的原始响应（`BaseMessage`）和解析后的响应；如果解析出错，也会捕获并返回异常。此时输出总是包含 `'raw'`、`'parsed'` 和 `'parsing_error'` 三个键的字典。模型拒绝请求时会抛出 `ModelRefusalError`；若 `include_raw` 为 `True`，则将该异常作为 `'parsing_error'` 返回。默认值：`False`。 |
| <span id="method"></span>`method` | `Literal['function_calling', 'json_schema']` | 否 | 获取结构化输出的方式。默认使用 `'function_calling'`，通过强制工具调用获取结构化输出。如果启用了 `thinking` 或模型不支持强制工具调用（如 Claude Opus 5.5、Claude Fable 5.1、Claude Sonnet 5.5），则不会强制调用，若未生成工具调用，则抛出 `OutputParserException`。`'json_schema'` 则使用 Claude 专用的[结构化输出](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)功能。 |
| <span id="kwargs"></span>`kwargs` | `Any` | 否 | 通过 `**kwargs` 传入的额外关键字参数会被忽略。 |

## 返回值 {#returns}


`Runnable[LanguageModelInput, dict | BaseModel]`

返回一个 `Runnable`，其输入与 `langchain_core.language_models.chat.BaseChatModel` 相同。

当 `include_raw` 为 `False` 且 `schema` 是 Pydantic 类时，`Runnable` 输出该类的实例；否则，在 `include_raw` 为 `False` 的情况下输出 `dict`。

若 `include_raw` 为 `True`，`Runnable` 输出包含下列键的字典：

- `'raw'`：原始响应，类型为 `BaseMessage`。

- `'parsed'`：解析失败时为 `None`，否则类型取决于上文所述的 `schema`。

- `'parsing_error'`：解析异常，类型为 `BaseException | None`。
