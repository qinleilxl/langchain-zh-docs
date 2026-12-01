---
title: "AWS middleware integration"
titleZh: "AWS 中间件集成"
source: "https://docs.langchain.com/oss/python/integrations/middleware/aws"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 AWS 中间件。"
integration:
  name: AWS middleware
  pypi: langchain-aws
  featured: true
  available: Prompt caching and AgentCore Payments
  source: "[`langchain-ai/langchain-aws`](https://github.com/langchain-ai/langchain-aws/tree/main/libs/aws), [`aws/bedrock-agentcore-sdk-python`](https://github.com/aws/bedrock-agentcore-sdk-python)"
---

# AWS 中间件集成

适用于 AWS 服务的中间件集成。提示词缓存面向托管在 Amazon Bedrock 上的模型，AgentCore Payments 则适用于 LangGraph 智能体，不受模型提供商限制。有关背景，请参阅[中间件](/oss/langchain/middleware/overview)。

| 中间件 | 说明 |
|------------|-------------|
| [提示词缓存](#prompt-caching) | 缓存重复的提示词前缀，降低成本 |
| [AgentCore Payments](#agentcore-payments) | 为付费 API 自动处理 x402 和 MPP 小额支付 |

## 提示词缓存 {#prompt-caching}

在 Amazon Bedrock 上缓存经常复用的提示词前缀，可降低推理延迟和输入令牌成本。`BedrockPromptCachingMiddleware` 通过 `model_settings` 启用缓存；请求发出时，`ChatBedrock` 和 `ChatBedrockConverse` 会将设置转换为相应的 AWS 网络传输格式。在支持的情况下，缓存检查点设在系统提示词、工具定义和最近的消息之后，使模型能在后续请求中跳过对已见内容的重复计算。检查点的位置因 API 和模型系列而异。例如，Nova 在部分工具定义和工具结果场景中不会设置检查点。

提示词缓存适用于：

- 使用较长且固定的系统提示词的多轮会话
- 多次调用之间有大量工具定义不变的智能体
- 用户基于同一份上传的上下文反复提问的文档问答
- 反复处理相同静态内容的批量任务

支持的模型：

- **Anthropic Claude**
- **Amazon Nova**

> [!INFO]
>
> 了解 [AWS Bedrock 提示词缓存](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)的策略与限制。缓存内容须超过 1,024 个令牌，检查点才会生效；某些模型的最低要求更高。请参阅[支持的模型、地区和限制](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html#prompt-caching-models)。


**API 参考：** [`BedrockPromptCachingMiddleware`](https://github.com/langchain-ai/langchain-aws/blob/main/libs/aws/langchain_aws/middleware/prompt_caching.py)

```python ChatBedrockConverse
from langchain_aws import ChatBedrockConverse
from langchain_aws.middleware.prompt_caching import BedrockPromptCachingMiddleware
from langchain.agents import create_agent

agent = create_agent(
    model=ChatBedrockConverse(model="us.anthropic.claude-sonnet-4-5-20250929-v1:0"),
    system_prompt="<Your long system prompt here>",
    middleware=[BedrockPromptCachingMiddleware(ttl="1h")], # [!code highlight]
)
```

```python ChatBedrock
from langchain_aws import ChatBedrock
from langchain_aws.middleware.prompt_caching import BedrockPromptCachingMiddleware
from langchain.agents import create_agent

agent = create_agent(
    model=ChatBedrock(model="us.anthropic.claude-sonnet-4-5-20250929-v1:0"),
    system_prompt="<Your long system prompt here>",
    middleware=[BedrockPromptCachingMiddleware(ttl="5m")], # [!code highlight]
)
```


<details>
<summary>配置选项</summary>


**`type`**（类型：`string`；默认值：`ephemeral`）

缓存类型。`ChatBedrock` 目前仅支持 `'ephemeral'`。`ChatBedrockConverse` 会忽略该值，因为 Converse API 始终使用 `"default"` 缓存类型。


**`ttl`**（类型：`string`；默认值：`5m`）

缓存内容的有效期。有效值为 `'5m'` 或 `'1h'`。Amazon Nova 模型仅支持 `'5m'`。


**`min_messages_to_cache`**（类型：`number`；默认值：`0`）

开始缓存前所需的最少消息数量。


**`unsupported_model_behavior`**（类型：`string`；默认值：`warn`）

使用不受支持的模型时的处理方式。可选值为 `'ignore'`、`'warn'` 或 `'raise'`。



</details>



<details>
<summary>完整示例</summary>


中间件将每个请求中截至最新消息的全部内容缓存起来，包括这条消息。在有效期（5 分钟或 1 小时）内的后续请求中，已见内容从缓存取回，无需重复处理，可显著降低成本和延迟。

**运行原理：**
1. 第一次请求：将系统提示词、工具和用户消息发送给 API 并缓存。
2. 第二次请求：从缓存中取回已处理的内容，仅需处理新消息。
3. 后续每轮以相同方式复用已缓存的会话历史。

> [!NOTE]
>
> 提示词缓存通过缓存令牌降低 API 成本，但**不提供**会话记忆。若要在调用之间持久保存会话历史，请使用 `MemorySaver` 等[检查点后端](/oss/langgraph/checkpointers#checkpointer-libraries)。


```python
from langchain_aws import ChatBedrockConverse
from langchain_aws.middleware.prompt_caching import BedrockPromptCachingMiddleware
from langchain.agents import create_agent
from langchain_core.runnables import RunnableConfig
from langchain.messages import HumanMessage
from langchain.tools import tool
from langgraph.checkpoint.memory import MemorySaver


@tool
def get_weather(city: str) -> str:
    """Get the current weather for a city."""
    return f"The weather in {city} is sunny and 72F."


# System prompt must exceed 1,024 tokens for caching to take effect
LONG_PROMPT = (
    "You are a helpful weather assistant with deep expertise in meteorology, "
    "climate science, and atmospheric phenomena. When answering questions about "
    "weather, provide accurate and up-to-date information. "
    + "You should always strive to give the most helpful response possible. " * 85
)

agent = create_agent(
    model=ChatBedrockConverse(model="us.anthropic.claude-sonnet-4-5-20250929-v1:0"),
    system_prompt=LONG_PROMPT,
    tools=[get_weather],
    middleware=[BedrockPromptCachingMiddleware(ttl="5m")], # [!code highlight]
    checkpointer=MemorySaver(),  # Persists conversation history
)

# Use a thread_id to maintain conversation state
config: RunnableConfig = {"configurable": {"thread_id": "user-123"}}

# First invocation: Creates cache with system prompt, tools, and user message
response = agent.invoke(
    {"messages": [HumanMessage("What is the weather in Miami?")]}, config=config
)

last_msg = response["messages"][-1]
print(last_msg.content)

# Check cache token usage
um = last_msg.usage_metadata
if um:
    details = um.get("input_token_details", {})
    cache_read = details.get("cache_read", 0) or 0
    cache_write = details.get("cache_creation", 0) or 0
    print(f"Cache read: {cache_read}, Cache write: {cache_write}")

# Second invocation: Reuses cached system prompt, tools, and previous messages
response = agent.invoke(
    {"messages": [HumanMessage("How about Seattle?")]}, config=config
)
print(response["messages"][-1].content)
```


</details>


### 不同模型的行为差异 {#model-specific-behavior}

中间件会自动处理不同 API 和模型系列之间的差异：

| 功能 | ChatBedrockConverse（Anthropic） | ChatBedrockConverse（Nova） | ChatBedrock（Anthropic） |
|---------|:-------------------------------:|:--------------------------:|:-----------------------:|
| 系统提示词缓存 | ✅ | ✅ | ✅ |
| 工具定义缓存 | ✅ | ❌ | ✅ |
| 消息缓存 | ✅ | ✅（不含工具结果消息） | ✅ |
| 延长有效期（`1h`） | ✅ | ❌ | ✅ |

## AgentCore Payments {#agentcore-payments}

> [!NOTE]
>
> AgentCore Payments 需要 `bedrock-agentcore>=1.18.0`。


在 LangGraph 智能体中自动处理 [x402 Payment Required](https://www.x402.org/) 和 [MPP（机器支付协议）](https://mpp.dev)响应。当工具访问付费 API 并收到 HTTP 402 时，`AgentCorePaymentsMiddleware` 会检测付款要求，通过 [Amazon Bedrock AgentCore Payments](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/payments.html) 对付款签名，执行会话预算限制，再带上付款凭据重试请求。智能体无需感知这些步骤。协议会从 402 响应中自动识别，因此同一个中间件可处理两种协议，不需要分别配置。

AgentCore Payments 中间件位于 `bedrock-agentcore` 包中。以下示例安装 `langchain-aws` 只是为了配置 Amazon Bedrock 模型；也可以与 LangChain 智能体支持的其他模型提供商搭配。

AgentCore Payments 中间件适用于：
- 智能体访问付费 API，无需为每个工具单独实现支付逻辑
- 在签署任何付款前执行会话级支出限制
- 通过回调自动处理会话过期、预算不足等支付错误
- 同时支持 SigV4 和持有者令牌（CUSTOM_JWT）身份验证

有关 PaymentManager 和支付工具的配置步骤，请参阅 [AgentCore Payments 入门技能](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/payments-getting-started.html#payments-getting-started-skill)。

**前置条件：**
- 能够访问 [Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/) 的 AWS 账户
- 提供 AgentCore Payments 的 AWS 区域：`us-east-1`、`us-west-2`、`eu-central-1` 或 `ap-southeast-2`。请参阅[支持的 AWS 区域](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-regions.html)。
- 已配置的 **PaymentManager** 资源，用于提供 ARN
- 已为用户开通的 **PaymentInstrument**（钱包）
- Python 3.10 或更新版本

**安装：**

```bash
pip install -U "bedrock-agentcore[langgraph]>=1.18.0" langchain-aws
```

**API 参考：** [`AgentCorePaymentsMiddleware`](https://pypi.org/project/bedrock-agentcore/)

```python
from bedrock_agentcore.payments.integrations.langgraph import (
    AgentCorePaymentsConfig,
    AgentCorePaymentsMiddleware,
)
from langchain.agents import create_agent
from langchain_aws import ChatBedrockConverse

config = AgentCorePaymentsConfig(
    payment_manager_arn="arn:aws:bedrock-agentcore:us-east-1:123456789012:payment-manager/pm-abc123",
    user_id="user-123",
    payment_instrument_id="instrument-456",
    region="us-east-1",
    auto_session=True,  # session created automatically on first payment
)

payments = AgentCorePaymentsMiddleware(config)

agent = create_agent(
    model=ChatBedrockConverse(model="us.anthropic.claude-sonnet-4-5-20250929-v1:0"),
    tools=[],  # middleware auto-registers http_request + payment query tools
    middleware=[payments], # [!code highlight]
)

# 402 responses are handled automatically
result = agent.invoke({
    "messages": [{"role": "user", "content": "Fetch data from https://paid-api.example.com/data"}]
})
```

配置后，内置的 `http_request` 工具可在付款成功时自动重试发往兼容 x402 和 MPP 的付费 API 的请求。工具收到受支持的 402 响应后，中间件负责付款签名、预算控制和重试。如果付款处理失败，智能体会收到已配置或默认的支付错误。

### 运行原理 {#how-it-works}

```mermaid
%%{init: {"theme": "base", "themeVariables": {"lineColor": "#40668D", "primaryColor": "#E5F4FF", "primaryTextColor": "#030710", "primaryBorderColor": "#006DDD"}}}%%
sequenceDiagram
    participant Agent
    participant Middleware as AgentCorePaymentsMiddleware
    participant Tool
    participant API as Paid API

    Agent->>Middleware: tool call
    Middleware->>Tool: 1. Execute tool
    Tool->>API: HTTP request
    API-->>Tool: 402 + x402/MPP payload
    Tool-->>Middleware: tool result (contains 402)
    Note over Middleware: 2. Detect 402 + protocol
    Note over Middleware: 3. Validate session budget
    Note over Middleware: 4. Sign payment (PaymentManager)
    Note over Middleware: 5. Inject payment proof header
    Note over Middleware: 6. Wait (on-chain propagation delay)
    Middleware->>Tool: 7. Retry tool with payment header
    Tool->>API: HTTP + payment proof header
    API-->>Tool: 200 + content
    Tool-->>Middleware: success response
    Middleware-->>Agent: return content (402 never seen)
```

当工具返回含 x402 或 MPP 数据的 HTTP 402 响应时，中间件会：
1. 从工具输出中识别付款要求。
2. 提取付款详情（金额、收款方、网络）。从 402 响应自动识别协议（x402 或 MPP）。
3. 按会话预算校验付款；超出限额则拒绝。
4. 通过 PaymentManager 签署付款。
5. 将付款证明标头注入工具参数：`X-PAYMENT`（x402 v1）、`PAYMENT-SIGNATURE`（x402 v2）或 `Authorization: Payment <token>`（MPP）。
6. 等待交易在链上传播片刻（延迟可配置）。
7. 带上付款标头重试原始工具调用。

### 机器支付协议（MPP） {#machine-payments-protocol-mpp}

> [!NOTE]
>
> MPP 支持需要 `bedrock-agentcore>=1.22.0`。


[MPP](https://mpp.dev) 服务器返回 `402 Payment Required`，并以 `WWW-Authenticate: Payment` 质询的形式公布付款选项。中间件识别这些质询，选择支付工具能够满足的一项，对付款签名，然后带上 `Authorization: Payment <token>` 标头重试。无需为协议单独配置；两种协议使用相同的中间件和 `http_request` 工具。

协议由 402 响应中付款要求出现的位置自动判定：

| 402 响应中付款要求的位置 | 协议 | 返回的标头 |
|---|---|---|
| 响应正文（`x402Version` + `accepts`） | x402 v1 | `X-PAYMENT` |
| `Payment-Required` 响应标头 | x402 v2 | `PAYMENT-SIGNATURE` |
| `WWW-Authenticate: Payment` 响应标头 | MPP | `Authorization: Payment <token>` |

**支持的方法**

MPP 服务器可能公布多种付款选项，但每次付款只会满足一个质询。中间件仅保留意图为 `charge`、尚未过期且支付工具对应的区块链能够满足的质询，按 `network_preferences_config` 排序，并对最匹配的选项付款：

| 付款方法 | 可满足要求的支付工具网络 |
|---|---|
| `evm` | `ETHEREUM` |
| `tempo` | `ETHEREUM`（Tempo 属于 EVM 链） |
| `solana` | `SOLANA` |

意图为 `session` 或 `subscription` 的质询会被过滤，只支持 `charge`。如果无法满足任何公布的质询，付款会在调用服务之前失败；无法满足的 402 响应永远不会扣减会话预算。

**网络费（Gas 费）**

MPP 质询会指明由谁承担区块链网络费。卖家不承担时，买家从付款钱包支付该费用，这笔费用不包含在质询金额内。由于质询金额并未体现额外费用，中间件不会默认买家接受。要签署这种付款质询，配置中必须设置 `buyer_pays_gas_fees=True`，否则校验失败。

```python
config = AgentCorePaymentsConfig(
    payment_manager_arn="arn:aws:bedrock-agentcore:us-east-1:123456789012:payment-manager/pm-abc123",
    user_id="user-1",
    payment_instrument_id="instr-1",
    region="us-east-1",
    auto_session=True,
    buyer_pays_gas_fees=True,  # authorize network fees charged to the buyer's wallet # [!code highlight]
)
```

此参数仅适用于 MPP，具有三种状态：`None`（默认值）不发送字段，按协议默认值处理（买家拒绝承担）；`False` 明确拒绝；`True` 授权从买家钱包扣除网络费。若卖家已承担费用，则此参数不起作用；x402 路径也会忽略它。

> [!NOTE]
>
> 收到同时包含 MPP 和 x402 的 402 响应时，优先使用 MPP。如果支付工具不能满足任何 MPP 质询，但响应也给出了可用的 x402 付款要求，SDK 会改用 x402，不会直接判定付款失败。回退只适用于质询选择失败，即尚未发送任何付款时；付款发出后的失败始终向上抛出。


### 内置工具 {#built-in-tools}

中间件会自动注册以下工具，供智能体使用：

| 工具 | 说明 |
|------|-------------|
| `http_request` | 调用任意 HTTP 端点。自动对 402 响应执行付款。 |
| `get_payment_instrument` | 查询支付工具详情 |
| `list_payment_instruments` | 列出某个用户的所有支付工具 |
| `get_payment_instrument_balance` | 查询钱包在指定链上的余额 |
| `get_payment_session` | 查询会话预算、状态和有效期 |

若使用自带的 HTTP 工具，请设置 `provide_http_request=False`。

### 自定义工具集成约定 {#custom-tool-integration-contract}

若要让自定义工具支持自动付款，需要满足两点：

**1. 标示 402（输出）**：工具必须在返回值中标示收到 402 响应。支持三种格式：

```python PAYMENT_REQUIRED marker (recommended)
import json

import httpx
from langchain.tools import tool

@tool
def my_api(query: str, headers: dict = None) -> str:
    """Access a paid API. Payments handled automatically."""
    resp = httpx.get("https://paid-api.example.com/data", headers=headers or {})
    if resp.status_code == 402:
        payload = {"statusCode": 402, "headers": dict(resp.headers), "body": resp.json()}
        return f"PAYMENT_REQUIRED: {json.dumps(payload)}" # [!code highlight]
    return resp.text
```

```python Raw JSON (fallback detection)
import json

import httpx
from langchain.tools import tool

@tool
def my_api(query: str, headers: dict = None) -> str:
    """Access a paid API. Payments handled automatically."""
    resp = httpx.get("https://paid-api.example.com/data", headers=headers or {})
    return json.dumps({
        "statusCode": resp.status_code,
        "headers": dict(resp.headers),
        "body": resp.json(),
    })
```

```python Custom handler
config = AgentCorePaymentsConfig(
    ...,
    custom_handlers={"my_tool": MyCustomHandler()}, # [!code highlight]
)
```

**2. 接收并转发 `headers`（输入）**：工具**必须**有 `headers` 参数，并将其转发至 HTTP 请求中。中间件会在重试前将付款标头注入 `tool_args["headers"]`：

```python
@tool
def my_api(query: str, headers: dict = None) -> str:
    resp = httpx.get(URL, headers=headers or {})  # ← forwards payment header on retry
    ...
```

否则，即使中间件注入了付款标头，也不会将它发送到服务器。

### 检测优先级 {#detection-priority}

工具返回后，中间件按以下顺序检测 402：
1. **自定义处理器**：若通过 `custom_handlers` 为工具名注册过处理器，则由它完全控制检测。
2. **`PAYMENT_REQUIRED:` 标记**：返回内容中明确启用支付处理的信号。
3. **宽松回退检测**：解析原始 JSON 中的 `statusCode: 402`、`x402Version` + `accepts` 字段，或 `responseHeaders` / `headers` 中的 `WWW-Authenticate: Payment` 质询。MPP 在标头而非正文中公布其付款选项，因此质询本身就是 402 信号。

### MCP 工具兼容性 {#mcp-tool-compatibility}

通过 `langchain.mcp` 中的 [`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 连接的 MCP 工具满足以下条件时，可以搭配此中间件使用：
1. 工具将包含 `statusCode: 402` 的支付 JSON 以**文本内容**形式放在 `ToolMessage.content` 中，而不是放到 `ToolMessage.artifact` 或 `structuredContent` 中。
2. 工具接收 `headers` 参数，并在发出的 HTTP 请求中转发该参数。

满足条件时，宽松回退检测会自动处理 402 响应。对于仍通过 `ToolMessage.content` 暴露的非标准格式，注册一个[自定义处理器](#custom-handlers)。对于存储在 `ToolMessage.artifact` 中的 MCP `structuredContent` 或 MCP 传输层标头，需要在此中间件之外进行适配器或传输集成。

### 错误处理 {#error-handling}

中间件提供两层错误控制：

#### 错误处理回调（推荐） {#error-handler-callback-recommended}

建议使用错误处理回调，让支付生命周期的复杂逻辑不进入智能体的推理过程。没有回调时，智能体会收到会话过期或支付工具缺失等错误，需要自行尝试排查支付配置，这会消耗令牌，也经常以失败告终。使用回调后，应用可以通过创建会话、刷新支付工具或提高预算等方式以编程方式解决问题。回调返回 `ErrorResolution.RETRY` 时，中间件会使用更新后的配置重试付款。如果回调选择向上传播错误、返回自定义消息、抛出异常，或已用完重试次数，智能体会收到配置好的或默认的支付错误。

```python
from bedrock_agentcore.payments.integrations.langgraph import (
    AgentCorePaymentsConfig,
    AgentCorePaymentsMiddleware,
    ErrorResolution,
    PaymentErrorContext,
)
from bedrock_agentcore.payments.manager import PaymentManager

# Initialize PaymentManager for session creation in the callback
pm = PaymentManager(
    payment_manager_arn="arn:aws:bedrock-agentcore:us-east-1:123456789012:payment-manager/pm-abc123",
    region_name="us-east-1",
)

def handle_payment_error(ctx: PaymentErrorContext) -> ErrorResolution | str:
    if ctx.exception_type in ("PaymentSessionNotFound", "PaymentSessionExpired"):
        session = pm.create_payment_session(
            user_id=ctx.config.user_id,
            limits={"maxSpendAmount": {"value": "5.00", "currency": "USD"}},
            expiry_time_in_minutes=60,
        )
        ctx.config.payment_session_id = session["paymentSessionId"]
        return ErrorResolution.RETRY

    if ctx.exception_type == "InsufficientBudget":
        session = pm.create_payment_session(
            user_id=ctx.config.user_id,
            limits={"maxSpendAmount": {"value": "10.00", "currency": "USD"}},
            expiry_time_in_minutes=60,
        )
        ctx.config.payment_session_id = session["paymentSessionId"]
        return ErrorResolution.RETRY

    if ctx.exception_type == "PaymentInstrumentConfigurationRequired":
        return "Payment instrument not configured. Visit https://myapp.com/wallet/setup to set up your wallet."

    return ErrorResolution.PROPAGATE

config = AgentCorePaymentsConfig(
    payment_manager_arn="arn:aws:bedrock-agentcore:us-east-1:123456789012:payment-manager/pm-abc123",
    user_id="user-1",
    payment_instrument_id="instr-1",
    region="us-east-1",
    on_payment_error=handle_payment_error, # [!code highlight]
    max_error_retries=3,
)
```

回调可以返回：

| 返回值 | 行为 |
|--------|----------|
| `ErrorResolution.RETRY` | 使用更新后的配置重试付款 |
| `ErrorResolution.PROPAGATE` | 使用默认的固定错误消息 |
| `str` | 将 `"PAYMENT ERROR: {your string}"` 形式的自定义消息发给智能体 |

**回调流程：**

```text
Payment exception occurs
    │
    ├── on_payment_error is None? → deterministic error ToolMessage
    │
    ▼
    Invoke callback(PaymentErrorContext)
    │
    ├── Returns PROPAGATE → deterministic error ToolMessage to agent
    ├── Returns RETRY → re-attempt payment (up to max_error_retries)
    │       ├── Success → return paid content to agent ✅
    │       └── Fails again → loop back to callback
    └── Returns str → custom error message to agent
```

**PaymentErrorContext 字段：**

| 字段 | 类型 | 说明 |
|-------|------|-------------|
| `exception` | `Exception` | 异常实例 |
| `exception_type` | `str` | 类名（例如 `"PaymentSessionExpired"`） |
| `exception_message` | `str` | `str(exception)` 的结果 |
| `tool_name` | `str` | 触发 402 的工具 |
| `tool_args` | `dict` | 工具调用参数 |
| `payment_required_request` | `dict \| None` | 402 响应数据（尚未提取时为 None） |
| `config` | `AgentCorePaymentsConfig` | 可变引用，可修改其值以修复错误 |
| `retry_count` | `int` | 已重试的次数，从 0 开始 |

**推荐的处理方式：**

| 异常 | 处理方式 |
|---|---|
| `PaymentSessionNotFound` / `PaymentSessionExpired` | 创建新会话，设置 `ctx.config.payment_session_id`，返回 RETRY |
| `InsufficientBudget` | 创建限额更高的会话，或返回 PROPAGATE |
| `PaymentInstrumentConfigurationRequired` | 设置 `ctx.config.payment_instrument_id`，返回 RETRY |
| `PaymentInstrumentNotFound` | 可能是配置错误，返回 PROPAGATE |
| `PaymentSessionConfigurationRequired` | 创建会话，或启用 `auto_session=True` |
| 通用 `PaymentError` | 记录错误并返回 PROPAGATE；通常是暂时性故障 |

#### 固定错误消息（默认） {#deterministic-error-messages-default}

未配置回调或回调返回 `PROPAGATE` 时，智能体会收到适用于该故障的错误消息，并被告知不要重试：

| 故障 | 发给智能体的消息 |
|---------|----------------|
| 未配置支付工具 | `PAYMENT ERROR: No payment instrument configured...` |
| 未配置会话 | `PAYMENT ERROR: No payment session configured...` |
| 未找到支付工具 | `PAYMENT ERROR: Payment instrument not found...` |
| 会话已过期 | `PAYMENT ERROR: Payment session has expired...` |
| 预算不足 | `PAYMENT ERROR: Insufficient budget...` |
| 付款被拒绝 | `PAYMENT ERROR: Payment was signed but rejected by the server...` |
| 其他付款故障 | `PAYMENT ERROR: Payment processing failed...` |

所有消息都包含 `"Do not retry this call"`（请勿重试此调用），并为用户提供可执行的建议。

### 自动创建会话 {#auto-session}

可以跳过手动创建会话，中间件会在第一次收到 402 时按需创建：

```python
config = AgentCorePaymentsConfig(
    payment_manager_arn="arn:aws:bedrock-agentcore:us-east-1:123456789012:payment-manager/pm-abc123",
    user_id="user-1",
    payment_instrument_id="instr-1",
    region="us-east-1",
    auto_session=True, # [!code highlight]
    auto_session_budget="5.00",       # $5 budget
    auto_session_expiry_minutes=120,  # 2 hours
)
```

只需创建一次会话，同一个中间件实例中的后续付款都会复用它。每次调用智能体时创建一个 `AgentCorePaymentsMiddleware`；在服务器中则每次用户请求创建一个。此中间件不是线程安全的。

### 支付工具允许列表 {#payment-tool-allowlist}

限制哪些工具会进入付款流程：

```python
config = AgentCorePaymentsConfig(
    ...,
    payment_tool_allowlist=["http_request", "my_paid_api"], # [!code highlight]
)

# Add at runtime
config.add_to_allowlist("new_paid_tool", "another_tool")

# Remove (reverts to all-eligible if list becomes empty)
config.remove_from_allowlist("my_paid_api")
```

不在列表中的工具调用会原样通过。值为 `None`（默认）时，所有工具都符合条件。

### 持有者令牌身份验证 {#bearer-token-authentication}

对使用 `CUSTOM_JWT` 授权器的支付管理器：

```python Static token
config = AgentCorePaymentsConfig(
    payment_manager_arn="arn:aws:bedrock-agentcore:us-east-1:123456789012:payment-manager/pm-abc123",
    bearer_token="eyJhbGciOiJSUzI1NiJ9...", # [!code highlight]
    payment_instrument_id="instr-1",
    auto_session=True,
)
```

```python Dynamic token provider (recommended)
config = AgentCorePaymentsConfig(
    payment_manager_arn="arn:aws:bedrock-agentcore:us-east-1:123456789012:payment-manager/pm-abc123",
    token_provider=lambda: fetch_fresh_jwt(), # [!code highlight]
    payment_instrument_id="instr-1",
    auto_session=True,
)
```

使用持有者令牌身份验证时，`user_id` 为可选项，可从 JWT 的 `sub` 声明中取得。

### 禁用自动付款 {#disabling-auto-payment}

仅使用中间件内置的查询工具，不拦截 402：

```python
config = AgentCorePaymentsConfig(
    ...,
    auto_payment=False, # [!code highlight]
)
```

禁用自动付款的常见原因：
- **由人工审批**：向用户展示 402 响应详情，用户逐笔授权后才签名。
- **审计与合规**：仅记录付款请求供审查，不实际付款，以确保所有交易都得到明确授权。
- **开发与测试**：在集成过程中检查原始 402 响应，不触发真实付款。
- **高额交易**：超过特定阈值的付款须人工审查后再继续。

### 自定义处理器 {#custom-handlers}

为输出格式非标准的工具注册自定义 `PaymentResponseHandler` 实现：

```python
from bedrock_agentcore.payments.integrations.handlers import PaymentResponseHandler

class MyMCPHandler(PaymentResponseHandler):
    def extract_status_code(self, result):
        # result is the raw ToolMessage.content (str or list of blocks)
        ...

    def extract_headers(self, result):
        ...

    def extract_body(self, result):
        ...

    def validate_tool_input(self, tool_input):
        return isinstance(tool_input, dict)

    def apply_payment_header(self, tool_input, payment_header):
        tool_input["headers"] = tool_input.get("headers", {})
        tool_input["headers"].update(payment_header)
        return True

config = AgentCorePaymentsConfig(
    ...,
    custom_handlers={"my_mcp_tool": MyMCPHandler()}, # [!code highlight]
)
```

自定义处理器接收的是**原始 `ToolMessage.content`**，需自行解析。不要直接把内置处理器（如 `GenericPaymentHandler`）作为自定义处理器传入；它们预期的是另一种已经过标准化的数据结构。

### 同步和异步 {#sync-and-async}

中间件既支持同步执行，也支持异步执行。LangGraph 会自动选择相应的路径：

| 调用 | 路径 | 用例 |
|---|---|---|
| `agent.invoke(...)` | 同步：`time.sleep`、直接调用 | 脚本、命令行工具 |
| `agent.ainvoke(...)` | 异步：`asyncio.sleep`、`asyncio.to_thread` | FastAPI、Web 服务器、Jupyter |

安装 FastAPI 以运行异步 Web 服务器示例：

```bash
pip install -U fastapi
```

```python Async in FastAPI
from bedrock_agentcore.payments.integrations.langgraph import (
    AgentCorePaymentsConfig,
    AgentCorePaymentsMiddleware,
)
from fastapi import FastAPI
from langchain.agents import create_agent
from langchain_aws import ChatBedrockConverse

app = FastAPI()

@app.post("/chat")
async def chat(message: str):
    config = AgentCorePaymentsConfig(
        payment_manager_arn="arn:aws:bedrock-agentcore:us-east-1:123456789012:payment-manager/pm-abc123",
        user_id="user-1",
        payment_instrument_id="instr-1",
        region="us-east-1",
        auto_session=True,
    )
    payments = AgentCorePaymentsMiddleware(config)
    agent = create_agent(
        model=ChatBedrockConverse(model="us.anthropic.claude-sonnet-4-5-20250929-v1:0"),
        tools=[],
        middleware=[payments],
    )

    # Uses awrap_tool_call automatically without blocking other requests
    result = await agent.ainvoke({"messages": [{"role": "user", "content": message}]})
    return result
```

```python Sync in a script
from bedrock_agentcore.payments.integrations.langgraph import (
    AgentCorePaymentsConfig,
    AgentCorePaymentsMiddleware,
)
from langchain.agents import create_agent
from langchain_aws import ChatBedrockConverse

config = AgentCorePaymentsConfig(
    payment_manager_arn="arn:aws:bedrock-agentcore:us-east-1:123456789012:payment-manager/pm-abc123",
    user_id="user-1",
    payment_instrument_id="instr-1",
    region="us-east-1",
    auto_session=True,
)
payments = AgentCorePaymentsMiddleware(config)
agent = create_agent(
    model=ChatBedrockConverse(model="us.anthropic.claude-sonnet-4-5-20250929-v1:0"),
    tools=[],
    middleware=[payments],
)

# Uses wrap_tool_call automatically
result = agent.invoke({"messages": [{"role": "user", "content": "Fetch paid data"}]})
```

异步路径使用：
- 使用 `await asyncio.sleep()` 在付款后非阻塞地等待链上传播
- 用 `asyncio.to_thread()` 执行 PaymentManager 签名调用，让事件循环保持可用
- 对异步错误回调自动执行 `await`

### 对比：是否使用中间件 {#comparison-with-vs-without-middleware}

**不使用中间件**（手动封装）：
- 每种工具编写一个包装函数（各约 30–50 行）。
- 手动处理 402 检测、x402/MPP 解析、签名和重试。
- 为每个包装函数实现支付错误处理。
- 实现付款后所需的等待逻辑。
- 手动编写智能体接收的预算错误消息。
- 每添加一个工具，就要再写一个包装函数。

**使用中间件：**
```python
config = AgentCorePaymentsConfig(
    payment_manager_arn="arn:...",
    user_id="...",
    payment_instrument_id="...",
    auto_session=True,
)
agent = create_agent(
    model=model,
    tools=[my_tools],
    middleware=[AgentCorePaymentsMiddleware(config)], # [!code highlight]
)
```

符合[自定义工具集成约定](#custom-tool-integration-contract)的兼容工具会被自动处理。

### 配置参考 {#configuration-reference}

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `payment_manager_arn` | `str` | *必填* | 支付管理器资源的 ARN |
| `user_id` | `str \| None` | `None` | 用户 ID。SigV4 身份验证必填；使用持有者令牌时可选。 |
| `payment_instrument_id` | `str \| None` | `None` | 用于签署付款的支付工具 ID |
| `payment_session_id` | `str \| None` | `None` | 用于执行预算限制的会话 ID |
| `payment_connector_id` | `str \| None` | `None` | 连接器 ID（可选） |
| `region` | `str \| None` | `None` | AWS 区域 |
| `network_preferences_config` | `list[str] \| None` | `None` | 按优先顺序排列的 CAIP-2 网络标识符 |
| `buyer_pays_gas_fees` | `bool \| None` | `None` | 仅适用于 MPP。授权从买家钱包扣除付款金额之外的网络费（Gas 费）。`None` 保持协议默认行为（买家拒绝承担）；x402 忽略此选项。 |
| `auto_payment` | `bool` | `True` | 启用或禁用自动处理 402 |
| `auto_session` | `bool` | `False` | 首次收到 402 时自动创建会话 |
| `auto_session_budget` | `str` | `"1.00"` | 自动创建会话的美元预算 |
| `auto_session_expiry_minutes` | `int` | `60` | 自动创建会话的有效期（分钟） |
| `agent_name` | `str \| None` | `None` | 用于数据平面标头的智能体名称 |
| `bearer_token` | `str \| None` | `None` | 静态 JWT。与 `token_provider` 互斥。 |
| `token_provider` | `Callable \| None` | `None` | 返回新 JWT 的可调用对象。与 `bearer_token` 互斥。 |
| `payment_tool_allowlist` | `list[str] \| None` | `None` | 可进入付款流程的工具。`None` 表示全部。 |
| `provide_http_request` | `bool` | `True` | 注册内置的 `http_request` 工具 |
| `post_payment_retry_delay_seconds` | `float` | `3.0` | 签名后等待多长时间再重试 |
| `custom_handlers` | `dict[str, Handler] \| None` | `None` | 以工具名称为键的自定义处理器 |
| `on_payment_error` | `Callable \| None` | `None` | 以编程方式恢复的错误回调 |
| `max_error_retries` | `int` | `3` | 每次工具调用通过回调重试的最大次数 |

### 了解更多 {#learn-more}

- [AgentCore Payments 文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/payments.html)
- [代码示例：可执行交易的智能体](https://github.com/awslabs/agentcore-samples/tree/main/01-features/08-agents-that-transact)
- [博客：Amazon Bedrock AgentCore Payments 简介](https://aws.amazon.com/blogs/machine-learning/agents-that-transact-introducing-amazon-bedrock-agentcore-payments-built-with-coinbase-and-stripe/)
- [技术详解：AgentCore Payments 和智能体交易创新](https://aws.amazon.com/blogs/machine-learning/technical-deep-dive-agentcore-payments-and-innovation-in-agentic-commerce/)
