---
source: https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model
title: init_chat_model
kind: function
descriptionZh: 使用统一入口初始化聊天模型，可固定模型，也可以在调用时切换模型和参数。
qualifiedName: langchain.chat_models.base.init_chat_model
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/chat_models/base.py#L232
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
init_chat_model(
    model: str | None = None,
    *,
    model_provider: str | None = None,
    configurable_fields: Literal["any"] | list[str] | tuple[str, ...] | None = None,
    config_prefix: str | None = None,
    **kwargs: Any,
) -> BaseChatModel | _ConfigurableModel
```

## 使用方式 {#description}

已知模型时，直接传入 `"提供方:模型名"` 即可得到聊天模型。需要在运行时切换模型或覆盖某些参数时，通过 `configurable_fields` 声明可调整的字段，调用时再传 `config`。先安装所选提供方的集成包，并按提供方要求配置认证。

## 参数 {#parameters}

### `model` {#model}

类型 `str | None`，默认 `None`。推荐使用 `"openai:gpt-5.5"` 这类带提供方前缀的模型名。仅给模型名时，函数会按前缀尝试推断提供方，不能保证成功。想让模型版本保持不变，应尽量使用带版本的模型 ID，而非可能被重新指向的别名。

| 模型名前缀（不区分大小写） | 推断的提供方 |
| --- | --- |
| `gpt-`、`o1`、`o3` | `openai` |
| `claude` | `anthropic` |
| `amazon.`、`anthropic.`、`meta.` | `bedrock` |
| `gemini` | `google_vertexai`；下一主版本计划调整默认值，如需固定请显式传 `model_provider` |
| `command` | `cohere` |
| `accounts/fireworks` | `fireworks` |
| `mistral`、`mixtral` | `mistralai` |
| `deepseek` | `deepseek` |
| `grok` | `xai` |
| `sonar` | `perplexity` |
| `solar` | `upstage` |
| `chatgpt`、`text-davinci` | `openai`（旧式名称） |

### `model_provider` {#model_provider}

类型 `str | None`，默认 `None`。可将提供方和模型名分开传入。比如 `model="claude-sonnet-4-5", model_provider="anthropic"` 等效于 `model="anthropic:claude-sonnet-4-5"`。分开传入适合从配置单独读取提供方，或在运行时分别替换模型和提供方。

| 提供方 | 需要安装的集成包 |
| --- | --- |
| `openai`、`azure_openai`、`langsmith` | `langchain-openai` |
| `anthropic` | `langchain-anthropic` |
| `azure_ai` | `langchain-azure-ai` |
| `google_vertexai`、`google_anthropic_vertex` | `langchain-google-vertexai` |
| `google_genai` | `langchain-google-genai` |
| `anthropic_bedrock`、`bedrock`、`bedrock_converse` | `langchain-aws` |
| `bedrock_mantle_openai` | `langchain-aws[openai]` |
| `bedrock_mantle_anthropic` | `langchain-aws[anthropic]` |
| `cohere` | `langchain-cohere` |
| `fireworks` | `langchain-fireworks` |
| `together` | `langchain-together` |
| `mistralai` | `langchain-mistralai` |
| `huggingface` | `langchain-huggingface` |
| `groq` | `langchain-groq` |
| `ollama` | `langchain-ollama` |
| `deepseek` | `langchain-deepseek` |
| `ibm` | `langchain-ibm` |
| `nvidia` | `langchain-nvidia-ai-endpoints` |
| `xai` | `langchain-xai` |
| `openrouter` | `langchain-openrouter` |
| `perplexity` | `langchain-perplexity` |
| `upstage` | `langchain-upstage` |
| `baseten` | `langchain-baseten` |
| `litellm` | `langchain-litellm` |
| `meta` | `langchain-meta` |

### `configurable_fields` {#configurable_fields}

指定允许在调用时覆盖的字段。传 `list[str]` 或 `tuple[str, ...]` 时，只允许列出的字段，名称不含 `config_prefix`。传 `"any"` 时不限制字段。省略此参数时，若已指定 `model`，默认没有可覆盖字段；若没指定 `model`，默认允许覆盖 `("model", "model_provider")`。

**安全提示：** `"any"` 也允许修改 `api_key` 和 `base_url`，可能把请求发送到其他服务或账号。调用配置来自不可信来源时，请显式列出允许修改的字段。

### `config_prefix` {#config_prefix}

类型 `str | None`，默认 `None`。同一个应用中使用多个可配置模型时，可给它们设置不同前缀。非空前缀在运行时使用 `config["configurable"]["{config_prefix}_{param}"]` 格式，例如 `"chat_model"`；不设前缀或使用空字符串时，直接使用字段名，例如 `"model"`。

### `**kwargs` {#kwargs}

其余关键字参数会传给底层聊天模型的构造方法，不传则为空。常用项有 `temperature`（随机性）、`max_tokens`（输出 token 上限）、`timeout`（等待秒数）、`max_retries`、`base_url` 和 `rate_limiter`（`BaseRateLimiter` 实例）。支持哪些参数由各[提供方集成](https://reference.langchain.com/python/integrations/)决定。

## 返回值 {#returns}

固定模型返回对应的 `BaseChatModel` 实例。可配置模型返回 `_ConfigurableModel` 包装对象，在调用时根据配置创建底层模型。其 `bind_tools()` 等声明式方法可以在实际选择模型之前调用。

## 示例 {#examples}

### 固定模型 {#initialize-a-non-configurable-model}

```python
from langchain.chat_models import init_chat_model

model = init_chat_model("openai:gpt-5.5", temperature=0)
reply = model.invoke("用一句话介绍上海。")
```

### 调用时选择模型 {#partially-configurable-model-with-no-default}

```python
from langchain.chat_models import init_chat_model

model = init_chat_model(temperature=0)
reply = model.invoke(
    "用一句话介绍上海。",
    config={"configurable": {"model": "openai:gpt-5.5"}},
)
```

### 覆盖默认模型与参数 {#fully-configurable-model-with-a-default}

```python
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "openai:gpt-5.5",
    configurable_fields=("model", "temperature"),
    config_prefix="chat",
    temperature=0,
)
reply = model.invoke(
    "用一句话介绍上海。",
    config={
        "configurable": {
            "chat_model": "anthropic:claude-opus-4-7",
            "chat_temperature": 0.6,
        }
    },
)
```

### 先绑定工具，再选择模型 {#bind-tools-to-a-configurable-model}

```python
from langchain.chat_models import init_chat_model
from pydantic import BaseModel

class GetTimezone(BaseModel):
    """查询城市的时区。"""
    city: str

model = init_chat_model("openai:gpt-5.5", configurable_fields=("model",))
model_with_tools = model.bind_tools([GetTimezone])
reply = model_with_tools.invoke(
    "东京属于哪个时区？",
    config={"configurable": {"model": "anthropic:claude-opus-4-7"}},
)
print(reply.tool_calls)
```

`bind_tools()` 只让模型可以请求工具，不会自动执行工具。需要自动执行时，可改用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)。
