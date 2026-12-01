---
title: "Truefoundry integrations"
titleZh: "TrueFoundry 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/truefoundry"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 TrueFoundry。"
---

# TrueFoundry 集成

TrueFoundry 提供企业级 [AI 网关](https://www.truefoundry.com/ai-gateway)，为 LangChain 等智能体框架提供治理和可观测性。TrueFoundry AI Gateway 为大语言模型提供统一入口，具备以下功能：

- **统一 API 访问：** 通过同一个 API 连接 250 多个大语言模型，涵盖 OpenAI、Claude、Gemini、Groq 和 Mistral。
- **低延迟：** 支持智能路由和负载均衡，内部延迟低于 3 毫秒。
- **企业级安全：** 符合 SOC 2、HIPAA 和 GDPR 要求，提供基于角色的访问控制（RBAC）和审计日志。
- **配额与成本管理：** 提供按令牌计算的配额、速率限制和全面的用量追踪。
- **可观测性：** 提供完整的请求与响应日志、指标和追踪记录，可自定义保留期限。


## 前提条件 {#prerequisites}

将 LangChain 与 TrueFoundry 集成之前，请确保具备：

1. **TrueFoundry 账号：** 一个已配置至少一个模型提供商的 [TrueFoundry 账号](https://www.truefoundry.com/register)。请参阅 [TrueFoundry 快速入门指南](https://docs.truefoundry.com/gateway/quick-start)。
2. **个人访问令牌：** 按照 [TrueFoundry 令牌生成指南](https://docs.truefoundry.com/gateway/authentication)生成令牌。

## 快速入门 {#quickstart}

可通过 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 接口连接 TrueFoundry 的统一大语言模型网关。

- 将 `base_url` 设置为你的 TrueFoundry 端点（见下文）。
- 将 `api_key` 设置为你的 TrueFoundry [PAT（个人访问令牌）](https://docs.truefoundry.com/gateway/authentication#personal-access-token-pat)。
- 使用统一代码片段所示的同一个 `model-name`。


### 安装 {#installation}

```bash pip
pip install langchain-openai
```

```bash uv
uv add langchain-openai
```

### 基本配置 {#basic-setup}

在 LangChain 中更新 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 模型，连接 TrueFoundry：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    api_key=TRUEFOUNDRY_API_KEY,
    base_url=TRUEFOUNDRY_GATEWAY_BASE_URL,
    model="openai-main/gpt-6.1-sol"  # Similarly you can call any model from any model provider
)

llm.invoke("What is the meaning of life, universe and everything?")
```

请求会通过你的 TrueFoundry 网关路由到指定的模型提供商。TrueFoundry 会自动处理速率限制、负载均衡和可观测性。

### LangGraph 集成 {#langgraph-integration}


```python
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, MessagesState
from langchain.messages import HumanMessage

# Define your LangGraph workflow
def call_model(state: MessagesState):
    model = ChatOpenAI(
        api_key=TRUEFOUNDRY_API_KEY,
        base_url=TRUEFOUNDRY_GATEWAY_BASE_URL,
        # Copy the exact model name from gateway
        model="openai-main/gpt-6.1-sol"
    )
    response = model.invoke(state["messages"])
    return {"messages": [response]}

# Build workflow
workflow = StateGraph(MessagesState)
workflow.add_node("agent", call_model)
workflow.set_entry_point("agent")
workflow.set_finish_point("agent")

app = workflow.compile()

# Run agent through TrueFoundry
result = app.invoke({"messages": [HumanMessage(content="Hello!")]})
```


## 可观测性与治理 {#observability-and-governance}

通过指标仪表板可以监控和分析：

- **性能指标：** 追踪请求延迟、首令牌用时（TTFS）及令牌间延迟（ITL）等主要指标，查看 P99、P90 和 P50 分位值。
- **成本和令牌用量：** 查看输入和输出令牌及对应费用的详细明细，了解应用成本。
- **使用模式：** 借助用户活跃度、模型分布及团队用量分析，了解应用如何被使用。
- **速率限制和负载均衡：** 配置限额，在多个模型间分配流量，并设置备用方案。

## 支持 {#support}

如有疑问、遇到问题或需要支持：

- **电子邮件：** [support@truefoundry.com](mailto:support@truefoundry.com)
- **文档：** [TrueFoundry 文档](https://docs.truefoundry.com/)
