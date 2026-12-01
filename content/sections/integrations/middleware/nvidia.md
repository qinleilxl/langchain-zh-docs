---
title: "NVIDIA middleware integration"
titleZh: "NVIDIA 中间件集成"
source: "https://docs.langchain.com/oss/python/integrations/middleware/nvidia"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 NVIDIA 中间件。"
integration:
  name: NVIDIA middleware
  featured: true
  available: Model routing and Nemotron 3 Ultra harness optimization
  source: "[`langchain-ai/langchain-nvidia`](https://github.com/langchain-ai/langchain-nvidia), [`langchain-ai/deepagents`](https://github.com/langchain-ai/deepagents)"
---

# NVIDIA 中间件集成

面向 NVIDIA 服务和模型的中间件集成及模型专用运行框架配置。可以用它们在 LangChain 聊天模型之间路由调用，也可以针对 NVIDIA Nemotron 3 Ultra 优化 Deep Agents 的行为。有关背景，请参阅[中间件](/oss/langchain/middleware/overview)。

若要使用默认的 Deep Agents 运行框架运行 Nemotron 3.5 Super VL，请参阅 [ChatNVIDIA 示例](/oss/integrations/chat/nvidia_ai_endpoints#use-nemotron-3-5-super-vl)。

## 概览 {#overview}

| 集成 | 说明 |
|-------------|-------------|
| [Nemotron 3 Ultra 的 Deep Agents 配置](#optimize-deep-agents-for-nemotron-3-ultra) | 使用模型专用提示词和中间件，提高智能体行为的可靠性 |
| [使用 NeMo Switchyard 路由模型](#model-routing-with-nemo-switchyard) | 将每次模型调用路由到由配置的 Switchyard 算法选定的目标 |

## 为 Nemotron 3 Ultra 优化 Deep Agents {#optimize-deep-agents-for-nemotron-3-ultra}

Deep Agents 内置了适用于 [NVIDIA Nemotron 3 Ultra](https://build.nvidia.com/nvidia/nemotron-3-ultra-550b-a55b) 的运行框架配置。它会添加模型专用的提示词指导、工具描述，以及用于工具调用、文件系统操作、重试、上下文管理和最终回答的中间件。此配置通过[基于评估结果的运行框架调优](https://developer.nvidia.com/blog/create-a-langchain-deep-agents-harness-profile-for-nvidia-nemotron-3-ultra-to-improve-performance/)开发而成。

> [!NOTE]
>
> 内置的 Nemotron 3 Ultra 运行框架配置需要 `deepagents>=0.7.0`。


### 此配置带来的变化 {#what-the-profile-changes}

- 修正常见的文件系统工具参数问题，并统一处理空的工具结果。
- 当 `read_file` 返回结果刚好占满一页时，提示智能体继续读取。
- 对一部分文件系统故障和模型限流进行重试。
- 统一 ChatNVIDIA 消息、推理标签和文本形式的工具调用。
- 为进度汇报、后续处理、实体识别和最终回答加入防护措施。

### 设置 {#setup}

安装 Deep Agents 和 NVIDIA 聊天模型集成：

```bash
pip install -U "deepagents>=0.7.0" langchain-nvidia-ai-endpoints
```

按 [ChatNVIDIA 设置指南](/oss/integrations/chat/nvidia_ai_endpoints#access-the-nvidia-api-catalog)配置 `NVIDIA_API_KEY`。

### 使用内置配置 {#use-the-built-in-profile}

使用 Nemotron 3 Ultra 模型创建 Deep Agent。Deep Agents 会识别该模型并自动应用对应配置，因此无需自行创建或传入它的中间件：

```python Create a profiled deep agent icon="robot"
from deepagents import create_deep_agent
from langchain_nvidia_ai_endpoints import ChatNVIDIA

model = ChatNVIDIA(model="nvidia/nemotron-3-ultra-550b-a55b")
agent = create_deep_agent(model=model)

result = agent.invoke({
    "messages": [
        {
            "role": "user",
            "content": "Inspect this project and summarize its architecture.",
        }
    ]
})
print(result["messages"][-1].content_blocks)
```

此配置已为 NVIDIA、Baseten、Fireworks、OpenRouter、Nebius 和 Together 提供的 Nemotron 3 Ultra 模型标识符注册。注册针对具体模型，不会影响这些提供商的其他模型。

### API 参考 {#api-reference}

- [Nemotron 3 Ultra 运行框架配置源码](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/profiles/harness/_nvidia_nemotron_3_ultra.py)
- [`HarnessProfile`](https://reference.langchain.com/python/deepagents/profiles/harness/harness_profiles#deepagents.profiles.harness.harness_profiles.HarnessProfile)

## 使用 NeMo Switchyard 路由模型 {#model-routing-with-nemo-switchyard}

实验性的 `SwitchyardRoutingMiddleware` 使用配置好的 [NeMo Switchyard](https://github.com/NVIDIA-NeMo/Switchyard) `libsy` 算法路由 Deep Agent 的每次模型调用。它可以组合成本和性能各异的 LangChain 聊天模型，而 Deep Agents 继续负责智能体循环、工具、状态及中间件组合。

> [!WARNING]
>
> 此集成仍处于实验阶段。其 API 和行为可能在不另行通知的情况下发生不兼容变更。用于应用前，请查看[目前的限制](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/switchyard#limitations)。


### 功能 {#features}

- 通过 `LangChainLlmClient` 将任意 [`BaseChatModel`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel) 适配为 Switchyard 目标。
- 使用已安装的 `nemo-switchyard` Python 绑定所提供的任一算法。
- 保留 Deep Agents 的工具绑定、回调、LangChain 追踪和结构化输出。
- 从每条返回的 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 中查看所选模型和完整的路由追踪记录。
- 使用同一种算法路由智能体的同步和异步调用。

### 设置 {#setup-2}

此集成需要 Python 3.12 或更新版本、NeMo Switchyard 源码副本和 `langchain-nvidia` 仓库的本地副本。请为路由器可能选用的每个聊天模型配置凭据。中间件本身不需要提供商 API 密钥。

#### 安装 {#installation}

从源码构建 Switchyard 的 `libsy` Python 绑定，然后安装此集成及其 Deep Agents 和 OpenRouter 依赖：

```bash
git clone https://github.com/NVIDIA-NeMo/Switchyard.git
python -m pip install -e ./Switchyard

git clone https://github.com/langchain-ai/langchain-nvidia.git
python -m pip install -e "./langchain-nvidia/libs/switchyard[openrouter]"
```

OpenRouter 示例需要 `OPENROUTER_API_KEY`。运行前，请确认你的账户有权访问配置的两个模型。

> [!NOTE]
>
> `SwitchyardRoutingMiddleware` 需要 `deepagents>=0.7.4`。


### 创建实例 {#instantiation}

创建两个 LangChain 聊天模型，将它们适配为 Switchyard 目标，再构建路由中间件。传给 `stage_router` 的目标顺序很重要：先传能力更强的目标，再传效率更高的目标。

```python Initialize middleware icon="arrows-shuffle"
from langchain_openrouter import ChatOpenRouter

from switchyard.libsy import LlmTarget, algorithms
from langchain_nvidia_switchyard import LangChainLlmClient, SwitchyardRoutingMiddleware

efficient_model = ChatOpenRouter(model="nvidia/nemotron-3-ultra-550b-a55b")
capable_model = ChatOpenRouter(model="anthropic/claude-sonnet-4.6")

router = algorithms.stage_router(
    LlmTarget("capable", LangChainLlmClient(capable_model)),
    LlmTarget("efficient", LangChainLlmClient(efficient_model)),
    picker="efficient_first",
    confidence_threshold=0.5,
    recent_window=3,
)

middleware = SwitchyardRoutingMiddleware(router)
```

分阶段路由由信号驱动。它可把普通轮次路由到效率更高的目标，把带有关键工具失败信号的轮次交给能力更强的目标，无需另外调用评判模型。

### 与 Deep Agent 搭配使用 {#use-with-a-deep-agent}

将中间件传给 [`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent)。Deep Agents 需要一个基础模型，不过中间件会在每次路由调用时替换它。复用一个已配置的目标，就无需创建一个实际不会用到的模型。

```python Agent with middleware icon="robot"
from deepagents import create_deep_agent

agent = create_deep_agent(
    model=efficient_model,
    middleware=[middleware],
)

result = await agent.ainvoke({
    "messages": [
        {
            "role": "user",
            "content": "Summarize the important files in this project.",
        }
    ]
})
```

推荐使用异步调用 `ainvoke`。在普通同步应用中可用 `agent.invoke(...)`，但在 Notebook、异步 Web 处理器和异步测试中，请使用 `await agent.ainvoke(...)`。

### 选择路由算法 {#choose-a-routing-algorithm}

`SwitchyardRoutingMiddleware` 接收一个不透明的 `switchyard.libsy.Algorithm` 对象，因此不依赖某个具体路由策略。可从已安装绑定提供的算法中选择：

- **分阶段路由**：根据消息历史中的信号路由，包括助手调用的工具及工具结果；默认无需评判模型。
- **LLM 任务分类器**：在选择效率更高或能力更强的目标前，先调用评判模型。
- **随机路由**：按权重选择目标。可指定随机种子，使同一进程中的选择序列可复现。
- **空操作**：不调用提供商，仅检查中间件边界。

### 检查路由决策 {#inspect-routing-decisions}

每条经过路由的 `AIMessage` 都在 `response_metadata["switchyard"]` 中保留完整且按顺序排列的决策记录：

```python Inspect routing icon="route"
from langchain.messages import AIMessage

message = next(
    message
    for message in reversed(result["messages"])
    if isinstance(message, AIMessage)
)

routing = message.response_metadata["switchyard"]
print(routing["selected_model"])
print(routing["decisions"])
```

有些算法会作出不止一次决策。使用 `decisions` 查看完整追踪记录；`selected_model` 仅包含最终选择。

### API 参考 {#api-reference-2}

- [`SwitchyardRoutingMiddleware(algorithm)`](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/switchyard#switchyardroutingmiddlewarealgorithm)
- [`LangChainLlmClient(model)`](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/switchyard#langchainllmclientmodel)

## 另请参阅 {#see-also}

- [NVIDIA 集成](/oss/integrations/providers/nvidia)
- [`langchain-nvidia-switchyard` 软件包 README](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/switchyard#readme)
- [为 NVIDIA Nemotron 3 Ultra 创建 Deep Agents 运行框架配置](https://developer.nvidia.com/blog/create-a-langchain-deep-agents-harness-profile-for-nvidia-nemotron-3-ultra-to-improve-performance/)
- [Deep Agents 模型和动态选择](/oss/deepagents/models)
