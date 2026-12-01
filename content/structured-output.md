---
title: Structured output
titleZh: 结构化输出
descriptionZh: 让智能体按指定模式返回结构化数据，并处理验证失败和重试。
status: translated
source: https://docs.langchain.com/oss/python/langchain/structured-output
---

# 结构化输出

结构化输出让智能体以指定、可预测的格式返回数据。应用无需解析自然语言回复，就能直接使用 JSON 对象、[Pydantic 模型](https://docs.pydantic.dev/latest/concepts/models/#basic-model-usage)或 dataclass 等结构化数据。

> [!TIP]
>
> 本页介绍如何通过 `create_agent` 在智能体中使用结构化输出。若要在不使用智能体的情况下直接从模型获取结构化输出，参阅[模型：结构化输出](https://docs.langchain.com/oss/python/langchain/models.md#structured-output)。

LangChain 的 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 会自动处理结构化输出。你只需设定所需的结构化输出模式。模型生成数据后，智能体会提取并验证数据，再通过其状态中的 `structured_response` 键返回。

```python
def create_agent(
    ...
    response_format: Union[
        ToolStrategy[StructuredResponseT],
        ProviderStrategy[StructuredResponseT],
        type[StructuredResponseT],
        None,
    ]
)
```

## 响应格式 {#response-format}

使用 `response_format` 控制智能体如何返回结构化数据：

* **`ToolStrategy[StructuredResponseT]`**：使用工具调用实现结构化输出。
* **`ProviderStrategy[StructuredResponseT]`**：使用模型提供商的原生结构化输出。
* **`type[StructuredResponseT]`**：传入模式类型，根据模型能力自动选择最合适的策略。
* **`None`**：未显式请求结构化输出。

若直接提供模式类型，LangChain 会自动选择：

* 如果所选模型及其提供商支持原生结构化输出（例如 [OpenAI](https://docs.langchain.com/oss/python/integrations/providers/openai.md)、[Anthropic（Claude）](https://docs.langchain.com/oss/python/integrations/providers/anthropic.md)或 [xAI（Grok）](https://docs.langchain.com/oss/python/integrations/providers/xai)），使用 `ProviderStrategy`。
* 其他模型使用 `ToolStrategy`。

> [!WARNING]
>
> 必须用显式策略（`ProviderStrategy` 或 `ToolStrategy`）包装 JSON Schema 字典。直接将字典传给 `response_format` 时，不会自动识别。

> [!NOTE]
>
> 使用 `langchain>=1.1` 时，LangChain 会动态读取模型的[能力资料](https://docs.langchain.com/oss/python/langchain/models.md#model-profiles)，判断它是否支持原生结构化输出。如果没有相关资料，可以采用其他判定条件，或者手动指定：
>
> ```python
> custom_profile = {
>     "structured_output": True,
>     # ...
> }
> model = init_chat_model("...", profile=custom_profile)
> ```
>
> 若同时配置了工具，模型须支持同时使用工具和结构化输出。

结构化响应通过智能体最终状态的 `structured_response` 键返回。

## 提供商策略 {#provider-strategy}

有些模型提供商（例如 OpenAI、xAI（Grok）、Gemini、Anthropic（Claude））的 API 原生支持结构化输出。支持时，这是最可靠的方式。

要使用这一策略，请配置 `ProviderStrategy`：

```python
class ProviderStrategy(Generic[SchemaT]):
    schema: type[SchemaT]
    strict: bool | None = None
```

> [!NOTE]
>
> `strict` 参数要求 `langchain>=1.2`。

**`schema`**（必填）

定义结构化输出格式的模式，支持：

* **Pydantic 模型**：带字段验证的 `BaseModel` 子类。返回经过验证的 Pydantic 实例。
* **Dataclass**：带类型注解的 Python 数据类。返回字典。
* **TypedDict**：带类型的字典类。返回字典。
* **JSON Schema**：包含 JSON Schema 规范的字典。必须包含顶层键 `title` 和 `description`。返回字典。

**`strict`**

可选布尔参数；启用后要求输出严格符合模式。部分提供商支持此选项（例如 [OpenAI](https://docs.langchain.com/oss/python/integrations/chat/openai) 和 [xAI](https://docs.langchain.com/oss/python/integrations/chat/xai)）。默认为 `None`（未启用）。

如果将模式类型直接传给 [`create_agent.response_format`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)，且模型支持原生结构化输出，LangChain 会自动使用 `ProviderStrategy`：

```python Pydantic 模型
from pydantic import BaseModel, Field
from langchain.agents import create_agent


class ContactInfo(BaseModel):
    """Contact information for a person."""
    name: str = Field(description="The name of the person")
    email: str = Field(description="The email address of the person")
    phone: str = Field(description="The phone number of the person")

agent = create_agent(
    model="gpt-6.1-sol",
    response_format=ContactInfo  # Auto-selects ProviderStrategy
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Extract contact info from: John Doe, john@example.com, (555) 123-4567"}]
})

print(result["structured_response"])
# ContactInfo(name='John Doe', email='john@example.com', phone='(555) 123-4567')
```

```python Dataclass
from dataclasses import dataclass
from langchain.agents import create_agent


@dataclass
class ContactInfo:
    """Contact information for a person."""
    name: str # The name of the person
    email: str # The email address of the person
    phone: str # The phone number of the person

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ContactInfo  # Auto-selects ProviderStrategy
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Extract contact info from: John Doe, john@example.com, (555) 123-4567"}]
})

result["structured_response"]
# {'name': 'John Doe', 'email': 'john@example.com', 'phone': '(555) 123-4567'}
```

```python TypedDict
from typing_extensions import TypedDict
from langchain.agents import create_agent


class ContactInfo(TypedDict):
    """Contact information for a person."""
    name: str # The name of the person
    email: str # The email address of the person
    phone: str # The phone number of the person

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ContactInfo  # Auto-selects ProviderStrategy
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Extract contact info from: John Doe, john@example.com, (555) 123-4567"}]
})

result["structured_response"]
# {'name': 'John Doe', 'email': 'john@example.com', 'phone': '(555) 123-4567'}
```

```python JSON Schema
from langchain.agents import create_agent
from langchain.agents.structured_output import ProviderStrategy


contact_info_schema = {
    "title": "ContactInfo",
    "type": "object",
    "description": "Contact information for a person.",
    "properties": {
        "name": {"type": "string", "description": "The name of the person"},
        "email": {"type": "string", "description": "The email address of the person"},
        "phone": {"type": "string", "description": "The phone number of the person"}
    },
    "required": ["name", "email", "phone"]
}

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ProviderStrategy(contact_info_schema)
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Extract contact info from: John Doe, john@example.com, (555) 123-4567"}]
})

result["structured_response"]
# {'name': 'John Doe', 'email': 'john@example.com', 'phone': '(555) 123-4567'}
```

提供商原生结构化输出由模型提供商强制执行模式，因此可靠性高、验证严格。支持时优先使用。

> [!NOTE]
>
> 如果提供商原生支持所选模型的结构化输出，`response_format=ProductReview` 和 `response_format=ProviderStrategy(ProductReview)` 的效果相同。
>
> 无论采用哪种写法，如果模型不支持原生结构化输出，智能体都会回退到工具调用策略。

## 工具调用策略 {#tool-calling-strategy}

对于不支持原生结构化输出的模型，LangChain 使用工具调用得到同样的结果。支持工具调用的模型都可以使用这种策略，其中包括大多数现代模型。

要使用这一策略，请配置 `ToolStrategy`：

```python
class ToolStrategy(Generic[SchemaT]):
    schema: type[SchemaT]
    tool_message_content: str | None
    handle_errors: Union[
        bool,
        str,
        type[Exception],
        tuple[type[Exception], ...],
        Callable[[Exception], str],
    ]
```

**`schema`**（必填）

定义结构化输出格式的模式，支持：

* **Pydantic 模型**：带字段验证的 `BaseModel` 子类。返回经过验证的 Pydantic 实例。
* **Dataclass**：带类型注解的 Python 数据类。返回对应的数据类实例。
* **TypedDict**：带类型的字典类。返回字典。
* **JSON Schema**：包含 JSON Schema 规范的字典。必须包含顶层键 `title` 和 `description`。返回字典。
* **联合类型**：提供多种可选模式，模型会根据上下文选择最合适的一种。

**`tool_message_content`**

生成结构化输出时，返回的工具消息所使用的自定义内容。
如未提供，默认使用一条展示结构化响应数据的消息。

**`handle_errors`**

结构化输出验证失败时的处理策略。默认为 `True`。

* **`True`**：捕获所有错误，并使用默认错误消息模板。
* **`str`**：捕获所有错误，并使用此自定义消息。
* **`type[Exception]`**：只捕获指定类型的异常，并使用默认消息。
* **`tuple[type[Exception], ...]`**：只捕获指定的各类型异常，并使用默认消息。
* **`Callable[[Exception], str]`**：返回错误消息的自定义函数。
* **`False`**：不重试，让异常继续抛出。

```python Pydantic 模型
from pydantic import BaseModel, Field
from typing import Literal
from langchain.agents import create_agent
from langchain.agents.structured_output import ToolStrategy


class ProductReview(BaseModel):
    """Analysis of a product review."""
    rating: int | None = Field(description="The rating of the product", ge=1, le=5)
    sentiment: Literal["positive", "negative"] = Field(description="The sentiment of the review")
    key_points: list[str] = Field(description="The key points of the review. Lowercase, 1-3 words each.")

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ToolStrategy(ProductReview)
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Analyze this review: 'Great product: 5 out of 5 stars. Fast shipping, but expensive'"}]
})
result["structured_response"]
# ProductReview(rating=5, sentiment='positive', key_points=['fast shipping', 'expensive'])
```

```python Dataclass
from dataclasses import dataclass
from typing import Literal
from langchain.agents import create_agent
from langchain.agents.structured_output import ToolStrategy


@dataclass
class ProductReview:
    """Analysis of a product review."""
    rating: int | None  # The rating of the product (1-5)
    sentiment: Literal["positive", "negative"]  # The sentiment of the review
    key_points: list[str]  # The key points of the review

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ToolStrategy(ProductReview)
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Analyze this review: 'Great product: 5 out of 5 stars. Fast shipping, but expensive'"}]
})
result["structured_response"]
# ProductReview(rating=5, sentiment='positive', key_points=['fast shipping', 'expensive'])
```

```python TypedDict
from typing import Literal
from typing_extensions import TypedDict
from langchain.agents import create_agent
from langchain.agents.structured_output import ToolStrategy


class ProductReview(TypedDict):
    """Analysis of a product review."""
    rating: int | None  # The rating of the product (1-5)
    sentiment: Literal["positive", "negative"]  # The sentiment of the review
    key_points: list[str]  # The key points of the review

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ToolStrategy(ProductReview)
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Analyze this review: 'Great product: 5 out of 5 stars. Fast shipping, but expensive'"}]
})
result["structured_response"]
# {'rating': 5, 'sentiment': 'positive', 'key_points': ['fast shipping', 'expensive']}
```

```python JSON Schema
from langchain.agents import create_agent
from langchain.agents.structured_output import ToolStrategy


product_review_schema = {
    "title": "ProductReview",
    "type": "object",
    "description": "Analysis of a product review.",
    "properties": {
        "rating": {
            "type": ["integer", "null"],
            "description": "The rating of the product (1-5)",
            "minimum": 1,
            "maximum": 5
        },
        "sentiment": {
            "type": "string",
            "enum": ["positive", "negative"],
            "description": "The sentiment of the review"
        },
        "key_points": {
            "type": "array",
            "items": {"type": "string"},
            "description": "The key points of the review"
        }
    },
    "required": ["sentiment", "key_points"]
}

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ToolStrategy(product_review_schema)
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Analyze this review: 'Great product: 5 out of 5 stars. Fast shipping, but expensive'"}]
})
result["structured_response"]
# {'rating': 5, 'sentiment': 'positive', 'key_points': ['fast shipping', 'expensive']}
```

```python 联合类型
from pydantic import BaseModel, Field
from typing import Literal, Union
from langchain.agents import create_agent
from langchain.agents.structured_output import ToolStrategy


class ProductReview(BaseModel):
    """Analysis of a product review."""
    rating: int | None = Field(description="The rating of the product", ge=1, le=5)
    sentiment: Literal["positive", "negative"] = Field(description="The sentiment of the review")
    key_points: list[str] = Field(description="The key points of the review. Lowercase, 1-3 words each.")

class CustomerComplaint(BaseModel):
    """A customer complaint about a product or service."""
    issue_type: Literal["product", "service", "shipping", "billing"] = Field(description="The type of issue")
    severity: Literal["low", "medium", "high"] = Field(description="The severity of the complaint")
    description: str = Field(description="Brief description of the complaint")

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ToolStrategy(Union[ProductReview, CustomerComplaint])
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Analyze this review: 'Great product: 5 out of 5 stars. Fast shipping, but expensive'"}]
})
result["structured_response"]
# ProductReview(rating=5, sentiment='positive', key_points=['fast shipping', 'expensive'])
```

> 如果将原始 JSON Schema 字典传给 `ToolStrategy`，模型的工具调用参数会原样返回，不会在本地按模式验证。因此，即使启用了 `handle_errors`，也不会因违反该模式而重试。详见 [`ToolStrategy.handle_errors`](https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy/handle_errors)。

### 自定义工具消息内容 {#custom-tool-message-content}

`tool_message_content` 参数用于自定义生成结构化输出后出现在对话历史中的消息：

```python
from pydantic import BaseModel, Field
from typing import Literal
from langchain.agents import create_agent
from langchain.agents.structured_output import ToolStrategy


class MeetingAction(BaseModel):
    """Action items extracted from a meeting transcript."""
    task: str = Field(description="The specific task to be completed")
    assignee: str = Field(description="Person responsible for the task")
    priority: Literal["low", "medium", "high"] = Field(description="Priority level")

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ToolStrategy(
        schema=MeetingAction,
        tool_message_content="Action item captured and added to meeting notes!"
    )
)

agent.invoke({
    "messages": [{"role": "user", "content": "From our meeting: Sarah needs to update the project timeline as soon as possible"}]
})
```

```
================================ Human Message =================================

From our meeting: Sarah needs to update the project timeline as soon as possible
================================== Ai Message ==================================
Tool Calls:
  MeetingAction (call_1)
 Call ID: call_1
  Args:
    task: Update the project timeline
    assignee: Sarah
    priority: high
================================= Tool Message =================================
Name: MeetingAction

Action item captured and added to meeting notes!
```

如果没有设置 `tool_message_content`，最后一条 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage) 会是：

```
================================= Tool Message =================================
Name: MeetingAction

Returning structured response: {'task': 'update the project timeline', 'assignee': 'Sarah', 'priority': 'high'}
```

### 错误处理 {#error-handling}

模型通过工具调用生成结构化输出时可能出错。LangChain 提供重试机制，可自动处理这些错误。

#### 返回了多个结构化输出 {#multiple-structured-outputs-error}

模型误调用多个结构化输出工具时，智能体会在 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage) 中给出错误反馈，并提示模型重试：

```python
from pydantic import BaseModel, Field
from typing import Union
from langchain.agents import create_agent
from langchain.agents.structured_output import ToolStrategy


class ContactInfo(BaseModel):
    name: str = Field(description="Person's name")
    email: str = Field(description="Email address")

class EventDetails(BaseModel):
    event_name: str = Field(description="Name of the event")
    date: str = Field(description="Event date")

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ToolStrategy(Union[ContactInfo, EventDetails])  # Default: handle_errors=True
)

agent.invoke({
    "messages": [{"role": "user", "content": "Extract info: John Doe (john@email.com) is organizing Tech Conference on March 15th"}]
})
```

```
================================ Human Message =================================

Extract info: John Doe (john@email.com) is organizing Tech Conference on March 15th
None
================================== Ai Message ==================================
Tool Calls:
  ContactInfo (call_1)
 Call ID: call_1
  Args:
    name: John Doe
    email: john@email.com
  EventDetails (call_2)
 Call ID: call_2
  Args:
    event_name: Tech Conference
    date: March 15th
================================= Tool Message =================================
Name: ContactInfo

Error: Model incorrectly returned multiple structured responses (ContactInfo, EventDetails) when only one is expected.
 Please fix your mistakes.
================================= Tool Message =================================
Name: EventDetails

Error: Model incorrectly returned multiple structured responses (ContactInfo, EventDetails) when only one is expected.
 Please fix your mistakes.
================================== Ai Message ==================================
Tool Calls:
  ContactInfo (call_3)
 Call ID: call_3
  Args:
    name: John Doe
    email: john@email.com
================================= Tool Message =================================
Name: ContactInfo

Returning structured response: {'name': 'John Doe', 'email': 'john@email.com'}
```

#### 模式验证错误 {#schema-validation-error}

结构化输出与预期模式不一致时，智能体会给出具体的错误反馈：

```python
from pydantic import BaseModel, Field
from langchain.agents import create_agent
from langchain.agents.structured_output import ToolStrategy


class ProductRating(BaseModel):
    rating: int | None = Field(description="Rating from 1-5", ge=1, le=5)
    comment: str = Field(description="Review comment")

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ToolStrategy(ProductRating),  # Default: handle_errors=True
    system_prompt="You are a helpful assistant that parses product reviews. Do not make any field or value up."
)

agent.invoke({
    "messages": [{"role": "user", "content": "Parse this: Amazing product, 10/10!"}]
})
```

```
================================ Human Message =================================

Parse this: Amazing product, 10/10!
================================== Ai Message ==================================
Tool Calls:
  ProductRating (call_1)
 Call ID: call_1
  Args:
    rating: 10
    comment: Amazing product
================================= Tool Message =================================
Name: ProductRating

Error: Failed to parse structured output for tool 'ProductRating': 1 validation error for ProductRating.rating
  Input should be less than or equal to 5 [type=less_than_equal, input_value=10, input_type=int].
 Please fix your mistakes.
================================== Ai Message ==================================
Tool Calls:
  ProductRating (call_2)
 Call ID: call_2
  Args:
    rating: 5
    comment: Amazing product
================================= Tool Message =================================
Name: ProductRating

Returning structured response: {'rating': 5, 'comment': 'Amazing product'}
```

#### 错误处理策略 {#error-handling-strategies}

可以通过 `handle_errors` 参数自定义错误处理方式：

**自定义错误消息：**

```python
ToolStrategy(
    schema=ProductRating,
    handle_errors="Please provide a valid rating between 1-5 and include a comment."
)
```

如果 `handle_errors` 是字符串，智能体总会用一条固定的工具消息提示模型重试：

```
================================= Tool Message =================================
Name: ProductRating

Please provide a valid rating between 1-5 and include a comment.
```

**只处理特定异常：**

```python
ToolStrategy(
    schema=ProductRating,
    handle_errors=ValueError  # Only retry on ValueError, raise others
)
```

如果 `handle_errors` 是异常类型，只有抛出的异常属于该类型时，智能体才会重试，并使用默认错误消息。其他情况下会抛出异常。

**处理多种异常类型：**

```python
ToolStrategy(
    schema=ProductRating,
    handle_errors=(ValueError, TypeError)  # Retry on ValueError and TypeError
)
```

如果 `handle_errors` 是异常类型元组，只有抛出的异常属于其中某种类型时，智能体才会重试，并使用默认错误消息。其他情况下会抛出异常。

**自定义错误处理函数：**

```python

from langchain.agents.structured_output import StructuredOutputValidationError
from langchain.agents.structured_output import MultipleStructuredOutputsError

def custom_error_handler(error: Exception) -> str:
    if isinstance(error, StructuredOutputValidationError):
        return "There was an issue with the format. Try again."
    elif isinstance(error, MultipleStructuredOutputsError):
        return "Multiple structured outputs were returned. Pick the most relevant one."
    else:
        return f"Error: {str(error)}"


agent = create_agent(
    model="gpt-6.1-sol",
    tools=[],
    response_format=ToolStrategy(
                        schema=Union[ContactInfo, EventDetails],
                        handle_errors=custom_error_handler
                    )  # Default: handle_errors=True
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "Extract info: John Doe (john@email.com) is organizing Tech Conference on March 15th"}]
})

for msg in result['messages']:
    # If message is actually a ToolMessage object (not a dict), check its class name
    if type(msg).__name__ == "ToolMessage":
        print(msg.content)
    # If message is a dictionary or you want a fallback
    elif isinstance(msg, dict) and msg.get('tool_call_id'):
        print(msg['content'])

```

遇到 `StructuredOutputValidationError` 时：

```
================================= Tool Message =================================
Name: ToolStrategy

There was an issue with the format. Try again.
```

遇到 `MultipleStructuredOutputsError` 时：

```
================================= Tool Message =================================
Name: ToolStrategy

Multiple structured outputs were returned. Pick the most relevant one.
```

遇到其他错误时：

```
================================= Tool Message =================================
Name: ToolStrategy

Error: <error message>
```

**不处理错误：**

```python
response_format = ToolStrategy(
    schema=ProductRating,
    handle_errors=False  # All errors raised
)
```

#### 模型拒绝 {#model-refusal}

模型拒绝时不会返回结构化输出。使用 `ProviderStrategy` 时，智能体会抛出 `StructuredOutputValidationError`。使用 `ToolStrategy` 时，智能体会结束运行，但不会生成 `structured_response`。要让两种策略都抛出 [`ModelRefusalError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError)，请添加 [`ModelRefusalMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware)：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelRefusalMiddleware

agent = create_agent(
    model="claude-sonnet-5-5",
    response_format=ProductRating,
    middleware=[ModelRefusalMiddleware()],
)
```

`ModelRefusalMiddleware` 要求 `langchain>=1.4.9`。处理方式参阅[处理拒绝](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#handle-a-refusal)。

## 处理链中的解析错误 {#handle-parsing-errors-in-chains}

上述策略（包括 `handle_errors` 控制的重试）适用于通过 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 创建的智能体。用管道运算符组合的链（例如 `prompt | model | parser`）没有针对输出解析失败的内置重试机制。可用以下方式处理链中格式不正确的模型输出：

* **模型层面的结构化输出**：通过 [`with_structured_output`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/with_structured_output) 将模式绑定到模型。如果提供商原生支持结构化输出，就会强制执行模式，从而避免大多数解析错误。参阅[模型：结构化输出](https://docs.langchain.com/oss/python/langchain/models.md#structured-output)。模型支持时，请采用这种方式。
* **让模型修复格式错误的输出**：用 [`langchain-classic`](https://pypi.org/project/langchain-classic) 的 `OutputFixingParser` 包装输出解析器。解析失败时，包装器会把格式有误的输出、解析器的格式说明及错误信息发给模型，再解析模型修正后的回复。

> [!NOTE]
>
> `OutputFixingParser` 需要安装 `langchain-classic`。v1 以前可通过 `langchain.output_parsers.OutputFixingParser` 使用。

```python
from langchain.chat_models import init_chat_model
from langchain_classic.output_parsers import OutputFixingParser
from langchain_core.output_parsers import PydanticOutputParser
from langchain_core.prompts import ChatPromptTemplate
from pydantic import BaseModel, Field


class ProductReview(BaseModel):
    """Analysis of a product review."""

    rating: int = Field(description="The rating of the product (1-5)", ge=1, le=5)
    sentiment: str = Field(description="The sentiment of the review")


model = init_chat_model("gpt-5.4")

base_parser = PydanticOutputParser(pydantic_object=ProductReview)
fixing_parser = OutputFixingParser.from_llm(
    parser=base_parser,
    llm=model,
    max_retries=3,
)

prompt = ChatPromptTemplate.from_messages([
    ("system", "Analyze the product review.\n{format_instructions}"),
    ("user", "{review}"),
]).partial(format_instructions=base_parser.get_format_instructions())

chain = prompt | model | fixing_parser

result = chain.invoke({"review": "Great product, 5 stars! Fast shipping, but expensive."})
# ProductReview(rating=5, sentiment='positive')
```

仅在首次解析失败时，包装后的解析器才会调用修复模型，因此正确的输出不会产生额外的模型调用。`max_retries` 决定抛出原始 `OutputParserException` 前尝试修复的次数。支持同步执行（`invoke`）和异步执行（`ainvoke`）。

`OutputFixingParser` 会发送格式有误的生成结果、解析器的格式说明和错误信息，但不会发送原始提示词。如果修复需要原始提示词提供上下文，请改用 `langchain-classic` 的 `RetryOutputParser`。它通过 `parse_with_prompt(completion, prompt_value)` 调用，而不是 `parse`，因此不能直接作为链中的最后一个管道步骤。

***

通过 MCP [将本文档连接到所用的智能体](https://docs.langchain.com/use-these-docs.md)，获取即时解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/structured-output.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
